import { comRecalculoDeAlertas } from '@/features/alertas/service';
import { avisarAlertasPendentes } from '@/features/alertas/evento';
import type { SQLiteDatabase } from 'expo-sqlite';
import { getDb } from '@/db/database';
import { avisarMudancaLancamentos } from '@/features/conquistas/gatilhos';
import { registrarTransicoes } from '@/features/saldo/alertas';
import {
  adicionarDias,
  adicionarIntervalo,
  posicaoNaSerie,
} from '../receitas/dates';
import type {
  Despesa,
  DespesaInput,
  EscopoSerie,
} from './types';
import { horizonteRecorrenciasDespesas, MAX_OCORRENCIAS_SERIE } from './validation';

const MAX_OCORRENCIAS = MAX_OCORRENCIAS_SERIE;

/** Falha ao gravar ou recalcular: a transação é revertida. */
export class FalhaPersistencia extends Error {}

/** Despesa inexistente ou já excluída. */
export class DespesaIndisponivel extends Error {}

/** Falha ao ler a base local. */
export class FalhaLeitura extends Error {}

const agora = () => new Date().toISOString();

/** Gera um UUID v4 no próprio dispositivo. */
export function gerarId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

/** Executa operações compostas em uma única transação. */
async function transacao<T>(
  fn: (tx: SQLiteDatabase) => Promise<T>,
): Promise<T> {
  try {
    const db = await getDb();
    let resultado!: T;

    await db.withExclusiveTransactionAsync(async (tx) => {
      resultado = await registrarTransicoes(tx, () => comRecalculoDeAlertas(tx, 'despesas', fn));
    });
    // UC13: reavaliar conquistas depois do commit (selos acompanham os dados, FA08).
    avisarMudancaLancamentos();

    avisarAlertasPendentes();
    return resultado;
  } catch (e) {
    if (e instanceof DespesaIndisponivel) throw e;
    throw new FalhaPersistencia(String(e));
  }
}

/** Centraliza o tratamento de falhas de leitura. */
async function leitura<T>(
  fn: (db: SQLiteDatabase) => Promise<T>,
): Promise<T> {
  try {
    return await fn(await getDb());
  } catch (e) {
    throw new FalhaLeitura(String(e));
  }
}
// ---------------------------------------------------------------- consultas

/**
 * Lista despesas de um intervalo [inicio, fim), mais recentes primeiro.
 * Com categoriaId, restringe a lista e o total a essa categoria (filtro por categoria, B/FA04).
 */
export function listarDespesas(
  inicio: string,
  fim: string,
  categoriaId: string | null = null,
) {
  return leitura(async (db) => {
    const itens = await db.getAllAsync<Despesa>(
      `SELECT * FROM despesas
       WHERE excluido_em IS NULL AND data >= ? AND data < ?
         AND (? IS NULL OR categoria_id = ?)
       ORDER BY data DESC, criado_em DESC`,
      [inicio, fim, categoriaId, categoriaId],
    );

    return {
      itens,
      total: itens.reduce((total, despesa) => total + despesa.valor_centavos, 0),
    };
  });
}

/** Busca uma despesa e sua recorrência, se houver. */
export function buscarDespesa(id: string) {
  return leitura(async (db) => {
    const despesa = await db.getFirstAsync<Despesa>(
      `SELECT * FROM despesas
       WHERE id = ? AND excluido_em IS NULL`,
      [id],
    );

    if (!despesa) return null;

    const recorrencia = despesa.recorrencia_id
      ? await db.getFirstAsync<RecorrenciaDespesa>(
          `SELECT * FROM recorrencias
           WHERE id = ? AND tipo = 'despesa'`,
          [despesa.recorrencia_id],
        )
      : null;

    return {
      despesa,
      recorrencia: recorrencia ?? null,
    };
  });
}
/** Completa as despesas recorrentes até 12 meses à frente. */
export function completarRecorrenciasDespesas() {
  return transacao(async (tx) => {
    const series = await tx.getAllAsync<{
      id: string;
      intervalo: number;
      unidade: 'dia' | 'mes' | 'ano';
      inicio: string;
      termino: string | null;
      valor_centavos: number;
      titulo: string;
      descricao: string | null;
      categoria_id: string | null;
      fixa_ou_variavel: 'fixa' | 'variavel' | null;
      essencial: 0 | 1 | null;
    }>(
      `SELECT * FROM recorrencias
       WHERE ativa = 1
         AND termino IS NULL
         AND excluido_em IS NULL
         AND tipo = 'despesa'`,
    );

    const limite = horizonteRecorrenciasDespesas();

    for (const serie of series) {
      await gerarOcorrencias(tx, serie, limite);
    }
  });
}
// ---------------------------------------------------------------- recorrência

/** Cria as ocorrências de uma série de despesas. */
async function gerarOcorrencias(
  tx: SQLiteDatabase,
  rec: {
    id: string;
    intervalo: number;
    unidade: 'dia' | 'mes' | 'ano';
    inicio: string;
    termino: string | null;
    valor_centavos: number;
    titulo: string;
    descricao: string | null;
    categoria_id: string | null;
    fixa_ou_variavel: 'fixa' | 'variavel' | null;
    essencial: 0 | 1 | null;
  },
  limite: string,
) {
  const ts = agora();

  for (let k = 0; k < MAX_OCORRENCIAS; k++) {
    const data = adicionarIntervalo(
      rec.inicio,
      k * rec.intervalo,
      rec.unidade,
    );

    if (data > limite) break;

    await inserirOcorrencia(tx, rec, data, ts);
  }
}

/** Grava uma ocorrência da série (id determinístico: não duplica se já existir). */
async function inserirOcorrencia(
  tx: SQLiteDatabase,
  rec: {
    id: string;
    intervalo: number;
    unidade: 'dia' | 'mes' | 'ano';
    inicio: string;
    termino: string | null;
    valor_centavos: number;
    titulo: string;
    descricao: string | null;
    categoria_id: string | null;
    fixa_ou_variavel: 'fixa' | 'variavel' | null;
    essencial: 0 | 1 | null;
  },
  data: string,
  ts: string,
) {
  await tx.runAsync(
    `INSERT OR IGNORE INTO despesas
      (id, valor_centavos, data, titulo, descricao, categoria_id,
       fixa_ou_variavel, essencial, recorrencia_id, sync_status,
       excluido_em, criado_em, atualizado_em)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pendente', NULL, ?, ?)`,
    [
      `${rec.id}_${data}`,
      rec.valor_centavos,
      data,
      rec.titulo,
      rec.descricao,
      rec.categoria_id,
      rec.fixa_ou_variavel,
      rec.essencial,
      rec.id,
      ts,
      ts,
    ],
  );
}
// ---------------------------------------------------------------- séries

type DadosSerie = Omit<DespesaInput, 'recorrencia'> & {
  recorrencia: NonNullable<DespesaInput['recorrencia']>;
};

/** Cria a série e gera suas ocorrências. */
async function criarSerie(
  tx: SQLiteDatabase,
  d: DadosSerie,
  ts: string,
) {
  const rec = {
    id: gerarId(),
    intervalo: d.recorrencia.intervalo,
    unidade: d.recorrencia.unidade,
    inicio: d.data,
    termino: d.recorrencia.termino,
    ativa: 1,
    valor_centavos: d.valorCentavos,
    titulo: d.titulo,
    descricao: d.descricao,
    categoria_id: d.categoriaId,
    fixa_ou_variavel: d.fixaOuVariavel,
    essencial: d.essencial,
    sync_status: 'pendente',
    atualizado_em: ts,
    excluido_em: null,
  };

  await tx.runAsync(
    `INSERT INTO recorrencias
      (id, tipo, intervalo, unidade, inicio, termino, ativa,
       valor_centavos, titulo, descricao, categoria_id,
       fixa_ou_variavel, essencial, sync_status, atualizado_em)
     VALUES (?, 'despesa', ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, 'pendente', ?)`,
    [
      rec.id,
      rec.intervalo,
      rec.unidade,
      rec.inicio,
      rec.termino,
      rec.valor_centavos,
      rec.titulo,
      rec.descricao,
      rec.categoria_id,
      rec.fixa_ou_variavel,
      rec.essencial,
      ts,
    ],
  );

  const horizonte =
    rec.termino ?? horizonteRecorrenciasDespesas();

  await gerarOcorrencias(
    tx,
    rec,
    horizonte < rec.inicio ? rec.inicio : horizonte,
  );
  return rec;
}
// ---------------------------------------------------------------- cadastro

/** Registra uma despesa única ou uma série recorrente. */
/** Registra a despesa. Devolve o id da despesa única, ou null quando cria uma série. */
export function registrarDespesa(d: DespesaInput): Promise<string | null> {
  return transacao(async (tx) => {
    const ts = agora();

    if (d.recorrencia) {
      await criarSerie(tx, d as DadosSerie, ts);
      return null;
    }

    const id = gerarId();

    await tx.runAsync(
      `INSERT INTO despesas
        (id, valor_centavos, data, titulo, descricao, categoria_id,
         fixa_ou_variavel, essencial, recorrencia_id, sync_status,
         excluido_em, criado_em, atualizado_em)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, 'pendente', NULL, ?, ?)`,
      [
        id,
        d.valorCentavos,
        d.data,
        d.titulo,
        d.descricao,
        d.categoriaId,
        d.fixaOuVariavel,
        d.essencial,
        ts,
        ts,
      ],
    );
    return id;
  });
}

// ---------------------------------------------------------------- edição e exclusão

const LAPIDE = `UPDATE despesas
  SET excluido_em = ?, sync_status = 'pendente', atualizado_em = ?`;

type RecorrenciaDespesa = {
  id: string;
  intervalo: number;
  unidade: 'dia' | 'mes' | 'ano';
  inicio: string;
  termino: string | null;
  ativa: number;
  valor_centavos: number;
  titulo: string;
  descricao: string | null;
  categoria_id: string | null;
  fixa_ou_variavel: 'fixa' | 'variavel' | null;
  essencial: 0 | 1 | null;
  excluido_em: string | null;
};

async function encerrarSerieAntes(
  tx: SQLiteDatabase,
  rec: RecorrenciaDespesa,
  dataCorte: string,
  ts: string,
) {
  const anterior = adicionarDias(dataCorte, -1);

  if (anterior < rec.inicio) {
    await tx.runAsync(
      `UPDATE recorrencias
       SET ativa = 0, sync_status = 'pendente', atualizado_em = ?
       WHERE id = ?`,
      [ts, rec.id],
    );
  } else {
    await tx.runAsync(
      `UPDATE recorrencias
       SET termino = ?, sync_status = 'pendente', atualizado_em = ?
       WHERE id = ?`,
      [anterior, ts, rec.id],
    );
  }
}

async function desativarSerie(
  tx: SQLiteDatabase,
  recId: string,
  ts: string,
) {
  await tx.runAsync(
    `UPDATE recorrencias
     SET ativa = 0, sync_status = 'pendente', atualizado_em = ?
     WHERE id = ?`,
    [ts, recId],
  );
}

async function excluirSerie(
  tx: SQLiteDatabase,
  recId: string,
  ts: string,
) {
  await tx.runAsync(
    `UPDATE recorrencias
     SET excluido_em = ?, ativa = 0, sync_status = 'pendente',
         atualizado_em = ?
     WHERE id = ?`,
    [ts, ts, recId],
  );
}

/** Edita uma despesa única ou uma ocorrência de série. */
export function editarDespesa(
  id: string,
  input: DespesaInput,
  escopo: EscopoSerie = 'esta',
) {
  return transacao(async (tx) => {
    const atual = await tx.getFirstAsync<Despesa>(
      `SELECT * FROM despesas
       WHERE id = ? AND excluido_em IS NULL`,
      [id],
    );

    if (!atual) throw new DespesaIndisponivel();

    const ts = agora();

    const rec = atual.recorrencia_id
      ? await tx.getFirstAsync<RecorrenciaDespesa>(
          `SELECT * FROM recorrencias WHERE id = ?`,
          [atual.recorrencia_id],
        )
      : null;

    const atualizarSelecionada = (desvincular = false) =>
      tx.runAsync(
        `UPDATE despesas
         SET valor_centavos = ?, data = ?, titulo = ?, descricao = ?,
             categoria_id = ?, fixa_ou_variavel = ?, essencial = ?
             ${desvincular ? ', recorrencia_id = NULL' : ''},
             sync_status = 'pendente', atualizado_em = ?
         WHERE id = ?`,
        [
          input.valorCentavos,
          input.data,
          input.titulo,
          input.descricao,
          input.categoriaId,
          input.fixaOuVariavel,
          input.essencial,
          ts,
          id,
        ],
      );

    // Despesa que não pertence a uma série.
    if (!rec) {
      if (input.recorrencia) {
        await tx.runAsync(`${LAPIDE} WHERE id = ?`, [ts, ts, id]);
        await criarSerie(tx, { ...input, recorrencia: input.recorrencia }, ts);
      } else {
        await atualizarSelecionada();
      }
      return;
    }

    const r = input.recorrencia;

    const mudouRecorrencia =
      !r ||
      r.intervalo !== rec.intervalo ||
      r.unidade !== rec.unidade ||
      (r.termino ?? null) !== (rec.termino ?? null);

    // Mudar a data de uma ocorrência com alcance "próximas" ou "todas" também refaz a série a partir
    // da nova data; senão, os meses entre a data antiga e a nova ficariam sem ocorrência.
    const mudouData = input.data !== atual.data;

    // Edita somente esta ocorrência ou mantém a repetição atual.
    if (escopo === 'esta' || (!mudouRecorrencia && !mudouData)) {
      await atualizarSelecionada();

      if (escopo === 'esta') return;

      const filtroData = escopo === 'proximas' ? 'AND data >= ?' : '';

      const parametros: (string | number | null)[] = [
        input.valorCentavos,
        input.titulo,
        input.descricao,
        input.categoriaId,
        input.fixaOuVariavel,
        input.essencial,
        ts,
        rec.id,
        id,
      ];

      if (escopo === 'proximas') parametros.push(atual.data);

      await tx.runAsync(
        `UPDATE despesas
         SET valor_centavos = ?, titulo = ?, descricao = ?,
             categoria_id = ?, fixa_ou_variavel = ?, essencial = ?,
             sync_status = 'pendente', atualizado_em = ?
         WHERE recorrencia_id = ? AND id <> ?
           AND excluido_em IS NULL ${filtroData}`,
        parametros,
      );

      await tx.runAsync(
        `UPDATE recorrencias
         SET valor_centavos = ?, titulo = ?, descricao = ?,
             categoria_id = ?, fixa_ou_variavel = ?, essencial = ?,
             sync_status = 'pendente', atualizado_em = ?
         WHERE id = ?`,
        [
          input.valorCentavos,
          input.titulo,
          input.descricao,
          input.categoriaId,
          input.fixaOuVariavel,
          input.essencial,
          ts,
          rec.id,
        ],
      );

      return;
    }

    // A repetição foi removida.
    if (!r) {
      if (escopo === 'proximas') {
        await atualizarSelecionada();

        await tx.runAsync(
          `${LAPIDE}
           WHERE recorrencia_id = ? AND data > ? AND id <> ?
             AND excluido_em IS NULL`,
          [ts, ts, rec.id, atual.data, id],
        );

        const fim =
          input.data > atual.data ? input.data : atual.data;

        await tx.runAsync(
          `UPDATE recorrencias
           SET termino = ?, sync_status = 'pendente', atualizado_em = ?
           WHERE id = ?`,
          [fim, ts, rec.id],
        );
      } else {
        await atualizarSelecionada(true);

        await tx.runAsync(
          `${LAPIDE}
           WHERE recorrencia_id = ? AND id <> ?
             AND excluido_em IS NULL`,
          [ts, ts, rec.id, id],
        );

        await desativarSerie(tx, rec.id, ts);
      }

      return;
    }

    // A repetição mudou: encerra a série antiga e cria outra.
    if (escopo === 'proximas') {
      // Corta a série antiga na data mais cedo entre a antiga e a nova: ao mover para trás,
      // as ocorrências antigas a partir da nova data sairiam duplicadas com a série nova.
      const corte = input.data < atual.data ? input.data : atual.data;

      await tx.runAsync(
        `${LAPIDE}
         WHERE recorrencia_id = ? AND data >= ?
           AND excluido_em IS NULL`,
        [ts, ts, rec.id, corte],
      );

      await encerrarSerieAntes(tx, rec, corte, ts);

      await criarSerie(tx, { ...input, recorrencia: r }, ts);
    } else {
      await tx.runAsync(
        `${LAPIDE}
         WHERE recorrencia_id = ? AND excluido_em IS NULL`,
        [ts, ts, rec.id],
      );

      await desativarSerie(tx, rec.id, ts);

      if (!mudouData) {
        await criarSerie(
          tx,
          { ...input, data: rec.inicio, recorrencia: r },
          ts,
        );
      } else {
        // A série nova começa exatamente na data escolhida (a grade segue o dia dela, então
        // 31/05 continua 31/05). As ocorrências que vinham antes da editada são gravadas
        // contando para trás a partir da nova data.
        const anteriores = posicaoNaSerie(rec, atual.data) ?? 0;
        const nova = await criarSerie(tx, { ...input, recorrencia: r }, ts);

        for (let k = 1; k <= anteriores; k++) {
          await inserirOcorrencia(
            tx,
            nova,
            adicionarIntervalo(input.data, -k * r.intervalo, r.unidade),
            ts,
          );
        }
      }
    }
  });
}

/** Exclui uma despesa ou as ocorrências selecionadas de uma série. */
export function excluirDespesa(
  id: string,
  escopo: EscopoSerie = 'esta',
) {
  return transacao(async (tx) => {
    const atual = await tx.getFirstAsync<Despesa>(
      `SELECT * FROM despesas
       WHERE id = ? AND excluido_em IS NULL`,
      [id],
    );

    if (!atual) throw new DespesaIndisponivel();

    const ts = agora();

    // Despesa única ou exclusão de apenas uma ocorrência.
    if (!atual.recorrencia_id || escopo === 'esta') {
      await tx.runAsync(`${LAPIDE} WHERE id = ?`, [ts, ts, id]);
      return;
    }

    const rec = await tx.getFirstAsync<RecorrenciaDespesa>(
      `SELECT * FROM recorrencias WHERE id = ?`,
      [atual.recorrencia_id],
    );

    if (escopo === 'todas') {
      await tx.runAsync(
        `${LAPIDE}
         WHERE recorrencia_id = ? AND excluido_em IS NULL`,
        [ts, ts, atual.recorrencia_id],
      );

      await excluirSerie(tx, atual.recorrencia_id, ts);
      return;
    }

    // Exclui esta ocorrência e todas as seguintes.
    await tx.runAsync(
      `${LAPIDE}
       WHERE recorrencia_id = ? AND data >= ?
         AND excluido_em IS NULL`,
      [ts, ts, atual.recorrencia_id, atual.data],
    );

    if (rec) {
      await encerrarSerieAntes(tx, rec, atual.data, ts);
    }
  });
}

/**
 * Desfaz uma exclusão recente ("Desfazer" do aviso): tira a lápide e marca para sincronizar,
 * para que a restauração também chegue à nuvem.
 */
export function restaurarDespesaExcluida(id: string): Promise<void> {
  return transacao(async (tx) => {
    await tx.runAsync(
      `UPDATE despesas SET excluido_em = NULL, sync_status = 'pendente', atualizado_em = ? WHERE id = ?`,
      [agora(), id],
    );
  });
}
