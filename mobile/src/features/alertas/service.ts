import type { SQLiteDatabase } from 'expo-sqlite';

import { auth } from '@/lib/firebase';
import { LIMIARES_ALERTA } from './config';

export type TipoAlerta = 'aproximacao' | 'ultrapassagem';

export interface Alerta {
  tipo: TipoAlerta;
  /** Id da categoria ou da meta de gasto. */
  ref_id: string;
  periodo: string;
  /** Nome da categoria ou objetivo da meta de gasto. */
  categoria_nome: string;
  gasto_centavos: number;
  limite_centavos: number;
  emitido_em: string | null;
  proprietario_uid: string | null;
}

export type OrigemAlerta = 'categoria' | 'meta';

interface Consumo {
  origem: OrigemAlerta;
  ref_id: string;
  periodo: string;
  categoria_nome: string;
  gasto_centavos: number;
  limite_centavos: number | null;
  limite_percentual_centesimos: number | null;
  renda_centavos: number;
}

type Escopo = 'despesas' | 'receitas' | 'categorias' | 'metas';
type ReferenciaConsumo = Pick<Consumo, 'ref_id' | 'periodo'>;

/** Consumo dos limites de categoria (RN14) e das metas de gasto (RN22), que são independentes (D31). */
async function consumos(tx: SQLiteDatabase, escopo: Escopo, referencia?: ReferenciaConsumo) {
  const filtro = (id: string, data: string) =>
    (referencia ? `AND ${id} = ? AND substr(${data}, 1, 7) = ?` : '');
  const alvo = referencia ? [referencia.ref_id, referencia.periodo] : [];
  return tx.getAllAsync<Consumo>(
    `WITH gastos AS (
       SELECT d.categoria_id, substr(d.data, 1, 7) AS periodo, SUM(d.valor_centavos) AS total
         FROM despesas d
         JOIN categorias c ON c.id = d.categoria_id
        WHERE d.excluido_em IS NULL AND c.excluido_em IS NULL AND c.limite_tipo IS NOT NULL
          AND (? <> 'receitas' OR c.limite_tipo = 'percentual_renda')
          ${filtro('d.categoria_id', 'd.data')}
        GROUP BY d.categoria_id, substr(d.data, 1, 7)
     ), rendas AS (
       SELECT substr(data, 1, 7) AS periodo, SUM(valor_centavos) AS total
         FROM receitas WHERE excluido_em IS NULL GROUP BY substr(data, 1, 7)
     )
     SELECT 'categoria' AS origem, c.id AS ref_id, g.periodo, c.nome AS categoria_nome, g.total AS gasto_centavos,
            c.limite_centavos, c.limite_percentual_centesimos, COALESCE(r.total, 0) AS renda_centavos
       FROM gastos g
       JOIN categorias c ON c.id = g.categoria_id
       LEFT JOIN rendas r ON r.periodo = g.periodo AND c.limite_tipo = 'percentual_renda'
     UNION ALL
     SELECT 'meta', m.id, substr(d.data, 1, 7), m.objetivo, SUM(d.valor_centavos),
            m.valor_alvo_centavos, NULL, 0
       FROM metas m
       JOIN despesas d ON d.excluido_em IS NULL AND d.data BETWEEN m.inicio AND m.prazo
      WHERE m.excluido_em IS NULL AND m.tipo = 'gasto'
        ${filtro('m.id', 'd.data')}
      GROUP BY m.id, substr(d.data, 1, 7)`,
    [escopo, ...alvo, ...alvo],
  );
}

function classificar(consumo: Consumo): { tipo: TipoAlerta; limite: number } | null {
  const escala = 10_000n;
  const limite = consumo.limite_centavos === null
    ? BigInt(consumo.renda_centavos) * BigInt(consumo.limite_percentual_centesimos ?? 0)
    : BigInt(consumo.limite_centavos) * escala;
  if (limite <= 0n) return null;

  const gasto = BigInt(consumo.gasto_centavos) * escala * escala;
  const limiteExibido = Math.max(1, Number((limite + escala / 2n) / escala));
  if (gasto > limite * LIMIARES_ALERTA.ultrapassagem) {
    return { tipo: 'ultrapassagem', limite: limiteExibido };
  }
  if (gasto >= limite * LIMIARES_ALERTA.aproximacao) {
    return { tipo: 'aproximacao', limite: limiteExibido };
  }
  return null;
}

const chaveConsumo = (consumo: ReferenciaConsumo) => JSON.stringify([consumo.ref_id, consumo.periodo]);

/** EX02: uma avaliação indisponível não invalida a operação que a disparou. */
async function avaliarConsumos(tx: SQLiteDatabase, escopo: Escopo, referencia?: ReferenciaConsumo) {
  try {
    return new Map((await consumos(tx, escopo, referencia)).map((consumo) => [
      chaveConsumo(consumo), { consumo, faixa: classificar(consumo) },
    ]));
  } catch (erro) {
    console.warn('Não foi possível calcular o consumo dos limites de gastos.', erro);
    return null;
  }
}

/** Consulta o consumo atual sem depender da última avaliação feita ao salvar. */
export async function revalidarAlertaPendente(tx: SQLiteDatabase, alerta: Alerta) {
  const avaliacoes = await avaliarConsumos(tx, 'despesas', alerta);
  if (!avaliacoes) return 'indisponivel';

  const atual = avaliacoes.get(chaveConsumo(alerta));
  if (!atual || atual.faixa?.tipo !== alerta.tipo) return null;

  return {
    origem: atual.consumo.origem,
    categoria_nome: atual.consumo.categoria_nome,
    gasto_centavos: atual.consumo.gasto_centavos,
    limite_centavos: atual.faixa.limite,
  };
}

/** Reavalia apenas as combinações de categoria ou meta de gasto e mês que mudaram na operação. */
export async function comRecalculoDeAlertas<T>(
  tx: SQLiteDatabase,
  escopo: Escopo,
  alterar: (tx: SQLiteDatabase) => Promise<T>,
): Promise<T> {
  const antes = await avaliarConsumos(tx, escopo);
  const resultado = await alterar(tx);
  if (!antes) return resultado;

  const depois = await avaliarConsumos(tx, escopo);
  if (!depois) return resultado;

  const alterados = [...depois].flatMap(([chave, avaliacao]) => {
    const anterior = antes.get(chave);
    antes.delete(chave);
    return anterior && JSON.stringify(anterior.consumo) === JSON.stringify(avaliacao.consumo)
      ? [] : [{ ...avaliacao, anteriorFaixa: anterior?.faixa }];
  });
  if (!alterados.length && !antes.size) return resultado;

  const uid = auth.currentUser?.uid ?? null;

  for (const { consumo, faixa, anteriorFaixa } of alterados) {
    await tx.runAsync(
      `DELETE FROM alertas WHERE ref_id = ? AND periodo = ? AND emitido_em IS NULL
        AND tipo IS NOT ? AND (proprietario_uid IS NULL OR proprietario_uid = ?)`,
      [consumo.ref_id, consumo.periodo, faixa?.tipo ?? null, uid],
    );
    if (!faixa) continue;

    const dados = [consumo.categoria_nome, consumo.gasto_centavos, faixa.limite];
    if (anteriorFaixa?.tipo === faixa.tipo || anteriorFaixa?.tipo === 'ultrapassagem') {
      await tx.runAsync(
        `UPDATE alertas SET categoria_nome = ?, gasto_centavos = ?, limite_centavos = ?
          WHERE tipo = ? AND ref_id = ? AND periodo = ? AND emitido_em IS NULL
            AND (proprietario_uid IS NULL OR proprietario_uid = ?)`,
        [...dados, faixa.tipo, consumo.ref_id, consumo.periodo, uid],
      );
    } else {
      // RN03: cada travessia do limiar gera um novo aviso, mesmo que o mês já tenha um emitido.
      await tx.runAsync(
        `INSERT INTO alertas
           (tipo, ref_id, periodo, categoria_nome, gasto_centavos, limite_centavos, proprietario_uid)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT (tipo, ref_id, periodo) DO UPDATE SET
           categoria_nome = excluded.categoria_nome, gasto_centavos = excluded.gasto_centavos,
           limite_centavos = excluded.limite_centavos, emitido_em = NULL
         WHERE alertas.proprietario_uid IS NULL OR alertas.proprietario_uid = excluded.proprietario_uid`,
        [faixa.tipo, consumo.ref_id, consumo.periodo, ...dados, uid],
      );
    }
  }

  for (const { consumo: removido } of antes.values()) {
    await tx.runAsync(
      `DELETE FROM alertas WHERE ref_id = ? AND periodo = ? AND emitido_em IS NULL
        AND (proprietario_uid IS NULL OR proprietario_uid = ?)`,
      [removido.ref_id, removido.periodo, uid],
    );
  }
  return resultado;
}
