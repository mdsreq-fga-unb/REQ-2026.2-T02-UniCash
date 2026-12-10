import type { SQLiteDatabase } from 'expo-sqlite';
import { getDb } from '@/db/database';
import { avisarMudancaLancamentos } from '@/features/conquistas/gatilhos';
import { VALOR_MAXIMO_CENTAVOS } from '@/features/receitas/money';
import { hojeISO } from '@/features/receitas/dates';
import { gerarId } from '@/features/receitas/service';
import { notificarAlteracaoMeta } from './integracoes';
import {
  CAMPOS_META,
  parseCamposRevisao,
  serializarCamposRevisao,
  type CampoMeta,
  type CamposRevisao,
} from './merge';
import type { Meta, MetaInput } from './types';
import {
  derivarInicioDeCriadoEm,
  EntradaMetaInvalida,
  MSG_META,
  validarDadosMeta,
} from './validation';

/** Meta inexistente ou já excluída. */
export class MetaIndisponivel extends Error {
  constructor() {
    super(MSG_META.indisponivel);
    this.name = 'MetaIndisponivel';
  }
}

/** Categoria escolhida para a meta não está ativa. */
export class CategoriaMetaIndisponivel extends Error {
  constructor() {
    super(MSG_META.categoriaIndisponivel);
    this.name = 'CategoriaMetaIndisponivel';
  }
}

/** Falha ao ler da base local. */
export class FalhaLeituraMeta extends Error {}

/** Falha ao gravar/recalcular; a transação reverteu e nada foi alterado. */
export class FalhaPersistenciaMeta extends Error {}

const agora = () => new Date().toISOString();

function revisoesIniciais(): string {
  const campos: CamposRevisao = {};
  for (const campo of CAMPOS_META) campos[campo] = 1;
  return serializarCamposRevisao(campos);
}

async function transacao<T>(fn: (tx: SQLiteDatabase) => Promise<T>): Promise<T> {
  try {
    const db = await getDb();
    let resultado!: T;
    await db.withExclusiveTransactionAsync(async (tx) => {
      resultado = await fn(tx as unknown as SQLiteDatabase);
    });
    // UC13: uma meta alcançada ou desfeita muda selos e pontos; reavalia depois do commit.
    avisarMudancaLancamentos();
    return resultado;
  } catch (e) {
    if (e instanceof MetaIndisponivel) throw e;
    if (e instanceof CategoriaMetaIndisponivel) throw e;
    if (e instanceof EntradaMetaInvalida) throw e;
    throw new FalhaPersistenciaMeta(String(e));
  }
}

async function leitura<T>(fn: (db: SQLiteDatabase) => Promise<T>): Promise<T> {
  try {
    return await fn(await getDb());
  } catch (e) {
    throw new FalhaLeituraMeta(String(e));
  }
}

async function exigirCategoriaAtiva(tx: SQLiteDatabase, categoriaId: string): Promise<void> {
  const categoria = await tx.getFirstAsync<{ id: string }>(
    'SELECT id FROM categorias WHERE id = ? AND excluido_em IS NULL',
    [categoriaId],
  );
  if (!categoria) throw new CategoriaMetaIndisponivel();
}

/** Cria uma meta local; só resolve após o commit. */
export async function criarMeta(input: MetaInput): Promise<string> {
  const id = await transacao(async (tx) => {
    const dados = validarDadosMeta(input);
    if (dados.tipo === 'gasto') await exigirCategoriaAtiva(tx, dados.categoriaId!);

    const inicio = hojeISO();
    if (inicio > dados.prazo) throw new EntradaMetaInvalida(MSG_META.prazoAntesInicio);

    const id = gerarId();
    const ts = agora();
    const valorAcumulado = dados.tipo === 'investimento' ? dados.valorAcumuladoCentavos : null;
    const acumuladoAtualizadoEm = valorAcumulado === null ? null : ts;

    await tx.runAsync(
      `INSERT INTO metas
        (id, objetivo, tipo, valor_alvo_centavos, prazo, inicio, categoria_id,
         valor_acumulado_centavos, valor_acumulado_atualizado_em, sync_status,
         excluido_em, criado_em, atualizado_em, revisao, campos_revisao,
         base_sincronizacao)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pendente', NULL, ?, ?, ?, ?, NULL)`,
      [
        id,
        dados.objetivo,
        dados.tipo,
        dados.valorAlvoCentavos,
        dados.prazo,
        inicio,
        dados.categoriaId,
        valorAcumulado,
        acumuladoAtualizadoEm,
        ts,
        ts,
        1,
        revisoesIniciais(),
      ],
    );
    return id;
  });

  await notificarAlteracaoMeta({ tipo: 'criada', metaId: id });
  return id;
}

/** Lista metas ativas por prazo, com o nome da categoria quando houver. */
export function listarMetas(): Promise<Meta[]> {
  return leitura(async (db) =>
    db.getAllAsync<Meta>(
      `SELECT m.*, c.nome AS categoria_nome,
              c.excluido_em AS categoria_excluida_em
         FROM metas m
         LEFT JOIN categorias c ON c.id = m.categoria_id
        WHERE m.excluido_em IS NULL
        ORDER BY m.prazo ASC, m.criado_em ASC, m.id ASC`,
    ),
  );
}

/** Busca uma meta ativa; retorna null se não existir ou estiver excluída. */
export function buscarMeta(id: string): Promise<Meta | null> {
  return leitura(async (db) =>
    db.getFirstAsync<Meta>(
      `SELECT m.*, c.nome AS categoria_nome,
              c.excluido_em AS categoria_excluida_em
         FROM metas m
         LEFT JOIN categorias c ON c.id = m.categoria_id
        WHERE m.id = ? AND m.excluido_em IS NULL`,
      [id],
    ),
  );
}

/**
 * Edita uma meta ativa e marca como pendente de sincronização.
 * O tipo é imutável. A categoria de gasto precisa estar ativa; o valor
 * acumulado de investimento pode ser nulo, zero, reduzido ou ampliado.
 */
export function editarMeta(id: string, input: MetaInput): Promise<void> {
  return atualizarMeta(id, () => input);
}

/** Soma um novo valor guardado ao total atual dentro da mesma transação. */
export function adicionarValorGuardado(id: string, centavos: number): Promise<void> {
  return atualizarMeta(id, (atual) => {
    if (atual.tipo !== 'investimento') throw new EntradaMetaInvalida(MSG_META.valorAcumuladoNaoSeAplica);
    if (!Number.isSafeInteger(centavos) || centavos <= 0) {
      throw new EntradaMetaInvalida('Informe um valor maior que zero para adicionar.');
    }
    const valorAcumuladoCentavos = (atual.valor_acumulado_centavos ?? 0) + centavos;
    if (valorAcumuladoCentavos > VALOR_MAXIMO_CENTAVOS) {
      throw new EntradaMetaInvalida(MSG_META.valorAcumuladoLimite);
    }
    return {
      objetivo: atual.objetivo,
      tipo: atual.tipo,
      valorAlvoCentavos: atual.valor_alvo_centavos,
      prazo: atual.prazo,
      categoriaId: atual.categoria_id,
      valorAcumuladoCentavos,
    };
  });
}

/**
 * Desfaz um valor guardado recém-adicionado ("Desfazer" do aporte rápido): subtrai do total,
 * sem deixar negativo. Subtrair (e não restaurar um total antigo) preserva aportes feitos em seguida.
 */
export function desfazerValorGuardado(id: string, centavos: number): Promise<void> {
  return atualizarMeta(id, (atual) => {
    if (atual.tipo !== 'investimento') throw new EntradaMetaInvalida(MSG_META.valorAcumuladoNaoSeAplica);
    return {
      objetivo: atual.objetivo,
      tipo: atual.tipo,
      valorAlvoCentavos: atual.valor_alvo_centavos,
      prazo: atual.prazo,
      categoriaId: atual.categoria_id,
      valorAcumuladoCentavos: Math.max(0, (atual.valor_acumulado_centavos ?? 0) - centavos),
    };
  });
}

async function atualizarMeta(id: string, obterDados: (atual: Meta) => MetaInput): Promise<void> {
  await transacao(async (tx) => {
    const atual = await tx.getFirstAsync<Meta>(
      'SELECT * FROM metas WHERE id = ? AND excluido_em IS NULL',
      [id],
    );
    if (!atual) throw new MetaIndisponivel();

    const dados = validarDadosMeta(obterDados(atual), { tipoAtual: atual.tipo });
    if (dados.tipo === 'gasto') await exigirCategoriaAtiva(tx, dados.categoriaId!);

    // Legado sem início: usa a data de criação quando válida; se nem ela
    // existir, a edição estabelece o início atual para permitir o cálculo.
    const inicio = atual.inicio ?? derivarInicioDeCriadoEm(atual.criado_em) ?? hojeISO();
    if (inicio > dados.prazo) throw new EntradaMetaInvalida(MSG_META.prazoAntesInicio);

    const ts = agora();
    const valorAcumulado = dados.tipo === 'investimento' ? dados.valorAcumuladoCentavos : null;
    const acumuladoMudou = valorAcumulado !== atual.valor_acumulado_centavos;
    const acumuladoAtualizadoEm =
      valorAcumulado === null
        ? null
        : acumuladoMudou || !atual.valor_acumulado_atualizado_em
          ? ts
          : atual.valor_acumulado_atualizado_em;

    const campos = parseCamposRevisao(atual.campos_revisao);
    const mudancas: CampoMeta[] = [];
    if (atual.objetivo !== dados.objetivo) mudancas.push('objetivo');
    if (atual.valor_alvo_centavos !== dados.valorAlvoCentavos) {
      mudancas.push('valor_alvo_centavos');
    }
    if (atual.prazo !== dados.prazo) mudancas.push('prazo');
    if (atual.inicio !== inicio) mudancas.push('inicio');
    if (atual.categoria_id !== dados.categoriaId) mudancas.push('categoria_id');
    if (
      atual.valor_acumulado_centavos !== valorAcumulado
      || atual.valor_acumulado_atualizado_em !== acumuladoAtualizadoEm
    ) {
      mudancas.push('valor_acumulado');
    }

    const revisaoAtual = atual.revisao ?? 0;
    const novaRevisao = mudancas.length > 0 ? revisaoAtual + 1 : revisaoAtual;
    for (const campo of mudancas) campos[campo] = novaRevisao;
    const camposRevisao = serializarCamposRevisao(campos);

    await tx.runAsync(
      `UPDATE metas
          SET objetivo = ?, tipo = ?, valor_alvo_centavos = ?, prazo = ?,
              inicio = ?, categoria_id = ?, valor_acumulado_centavos = ?,
              valor_acumulado_atualizado_em = ?, sync_status = 'pendente',
              atualizado_em = ?, revisao = ?, campos_revisao = ?
        WHERE id = ? AND excluido_em IS NULL`,
      [
        dados.objetivo,
        dados.tipo,
        dados.valorAlvoCentavos,
        dados.prazo,
        inicio,
        dados.categoriaId,
        valorAcumulado,
        acumuladoAtualizadoEm,
        ts,
        novaRevisao,
        camposRevisao,
        id,
      ],
    );
  });

  await notificarAlteracaoMeta({ tipo: 'editada', metaId: id });
}

/**
 * Exclusão lógica (tombstone). Nenhuma tabela de lançamentos é tocada; a
 * associação entre metas e lançamentos é derivada da categoria e do período.
 */
export async function excluirMeta(id: string): Promise<void> {
  await transacao(async (tx) => {
    const atual = await tx.getFirstAsync<Meta>(
      'SELECT * FROM metas WHERE id = ? AND excluido_em IS NULL',
      [id],
    );
    if (!atual) throw new MetaIndisponivel();

    const ts = agora();
    await tx.runAsync(
      `UPDATE metas
          SET excluido_em = ?, sync_status = 'pendente', atualizado_em = ?
        WHERE id = ? AND excluido_em IS NULL`,
      [ts, ts, id],
    );
  });

  await notificarAlteracaoMeta({ tipo: 'excluida', metaId: id });
}

/** Quantidade de metas (inclusive tombstones) aguardando sincronização. */
export function contarPendentesMetas(): Promise<number> {
  return leitura(async (db) => {
    const r = await db.getFirstAsync<{ n: number }>(
      "SELECT COUNT(*) AS n FROM metas WHERE sync_status = 'pendente'",
    );
    return r?.n ?? 0;
  });
}

/**
 * Desfaz uma exclusão recente ("Desfazer" do aviso): tira a lápide e marca para sincronizar,
 * para que a restauração também chegue à nuvem.
 */
export function restaurarMetaExcluida(id: string): Promise<void> {
  return transacao(async (tx) => {
    await tx.runAsync(
      `UPDATE metas SET excluido_em = NULL, sync_status = 'pendente', atualizado_em = ? WHERE id = ?`,
      [agora(), id],
    );
  });
}
