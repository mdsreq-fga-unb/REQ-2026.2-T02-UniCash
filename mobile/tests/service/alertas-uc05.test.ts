import { getDb } from '@/db/database';
import { criarCategoria, editarCategoria, excluirCategoria, semearCategoriasPadrao } from '@/features/categorias/service';
import { editarDespesa, excluirDespesa, registrarDespesa } from '@/features/despesas/service';
import type { DespesaInput } from '@/features/despesas/types';
import { criarMeta, editarMeta, excluirMeta } from '@/features/metas/service';
import type { MetaInput } from '@/features/metas/types';
import { editarReceita, registrarReceita } from '@/features/receitas/service';
import type { Alerta } from '@/features/alertas/service';
import { definirSessao } from '@/features/conta/sessao';
import { notificationPreferences } from '@/features/notificacoes/preferencias';
import { emitirAlertasPendentes } from '@/features/alertas/notificacoes';
import { instalarBanco, type BancoFalso } from '../helpers/fakeDb';
import { input } from '../helpers/dados';
import { fixarHoje, restaurarTempo } from '../helpers/tempo';

describe('UC05 — Monitorar limites de gastos', () => {
  let banco: BancoFalso;
  let categoriaId: string;

  const despesa = (valorCentavos: number, extra: Partial<DespesaInput> = {}): DespesaInput => ({
    data: '2026-10-16',
    titulo: 'Compra',
    valorCentavos,
    categoriaId,
    descricao: null,
    fixaOuVariavel: null,
    essencial: null,
    recorrencia: null,
    ...extra,
  });

  const alertas = () =>
    banco.sqlite.prepare('SELECT * FROM alertas ORDER BY periodo, tipo').all() as Alerta[];

  const notificador = () => ({
    disponivel: jest.fn(async () => true),
    emitir: jest.fn(async (_id: string, _titulo: string, _mensagem: string) => {}),
  });

  beforeEach(async () => {
    banco = instalarBanco();
    await notificationPreferences.definir('limite', true);
    categoriaId = await criarCategoria({ nome: 'Mercado', limite: { tipo: 'valor', valor: 10_000 } });
  });

  afterEach(() => banco.sqlite.close());

  it('emite aproximação em 80%, mantém 100% na mesma faixa e ultrapassa acima de 100%', async () => {
    const local = notificador();
    await registrarDespesa(despesa(7999));
    expect(alertas()).toEqual([]);
    await registrarDespesa(despesa(1));
    expect(alertas()).toEqual([expect.objectContaining({ tipo: 'aproximacao', gasto_centavos: 8000 })]);
    await emitirAlertasPendentes(local);
    await registrarDespesa(despesa(2000));
    expect(alertas()).toHaveLength(1);
    await registrarDespesa(despesa(1));
    expect(alertas()[1]).toMatchObject({ tipo: 'ultrapassagem', gasto_centavos: 10001 });
    await emitirAlertasPendentes(local);
    expect(local.emitir).toHaveBeenCalledTimes(2);
    expect(local.emitir.mock.calls[0][2]).toContain('Categoria Mercado (2026-10)');
  });

  it('gera só ultrapassagem em um salto e emite de novo na nova travessia e no mês seguinte', async () => {
    const local = notificador();
    await registrarDespesa(despesa(15000));
    expect(alertas().map((a) => a.tipo)).toEqual(['ultrapassagem']);
    await emitirAlertasPendentes(local);

    const id = banco.despesas()[0].id;
    await editarDespesa(id, despesa(7000));
    await editarDespesa(id, despesa(15000));
    expect(alertas()).toEqual([expect.objectContaining({ tipo: 'ultrapassagem', emitido_em: null })]);
    await emitirAlertasPendentes(local);
    expect(local.emitir).toHaveBeenCalledTimes(2);

    await registrarDespesa(despesa(15000, { data: '2026-11-01' }));
    await emitirAlertasPendentes(local);
    expect(local.emitir).toHaveBeenCalledTimes(3);
    expect(alertas().map((a) => a.periodo)).toEqual(['2026-10', '2026-11']);
  });

  /** Altera o gasto passo a passo, emite após cada um e devolve os avisos apresentados. */
  async function avisosAoGastar(...gastos: number[]) {
    const local = notificador();
    const avisos: string[][] = [];
    await registrarDespesa(despesa(gastos[0]));
    const { id } = banco.despesas()[0];
    for (const [i, gasto] of gastos.entries()) {
      if (i > 0) await editarDespesa(id, despesa(gasto));
      local.emitir.mockClear();
      await emitirAlertasPendentes(local);
      avisos.push(local.emitir.mock.calls.map(([, titulo]) => titulo));
    }
    return avisos;
  }
  const PROXIMO = ['Limite de gastos próximo'];
  const ULTRAPASSADO = ['Limite de gastos ultrapassado'];

  it.each([
    ['nova aproximação após cair abaixo de 80%', [8000, 7999, 8000], [PROXIMO, [], PROXIMO]],
    ['permanência na faixa de aproximação não repete', [8000, 9000, 10_000, 8500], [PROXIMO, [], [], []]],
    ['permanência acima de 100% não repete', [10_001, 12_000, 15_000], [ULTRAPASSADO, [], []]],
    ['volta de acima de 100% para a faixa de 80% a 100% não avisa', [10_001, 10_000, 8000], [ULTRAPASSADO, [], []]],
    ['nova ultrapassagem a partir da faixa de 80% a 100%', [10_001, 9000, 10_001], [ULTRAPASSADO, [], ULTRAPASSADO]],
    ['nova aproximação após ultrapassar e cair abaixo de 80%', [8000, 10_001, 5000, 8000], [PROXIMO, ULTRAPASSADO, [], PROXIMO]],
    ['salto repetido de abaixo de 80% para acima de 100%', [10_001, 5000, 10_001], [ULTRAPASSADO, [], ULTRAPASSADO]],
  ])('RN03: %s', async (_caso, gastos, esperados) => {
    expect(await avisosAoGastar(...gastos)).toEqual(esperados);
  });

  it('RN03: o limite alterado também provoca nova travessia', async () => {
    const local = notificador();
    await registrarDespesa(despesa(8000));
    await emitirAlertasPendentes(local);
    await editarCategoria(categoriaId, { nome: 'Mercado', limite: { tipo: 'valor', valor: 20_000 } });
    await editarCategoria(categoriaId, { nome: 'Mercado', limite: { tipo: 'valor', valor: 10_000 } });
    await emitirAlertasPendentes(local);
    expect(local.emitir).toHaveBeenCalledTimes(2);
  });

  it('RN03: a receita alterada provoca nova travessia do limite percentual', async () => {
    const local = notificador();
    await editarCategoria(categoriaId, { nome: 'Mercado', limite: { tipo: 'percentual_renda', valor: 5000 } });
    await registrarReceita(input({ valorCentavos: 10_000 }));
    const { id } = banco.receitas()[0];
    await registrarDespesa(despesa(4000));
    await emitirAlertasPendentes(local);
    await editarReceita(id, input({ valorCentavos: 20_000 }));
    await editarReceita(id, input({ valorCentavos: 10_000 }));
    await emitirAlertasPendentes(local);
    expect(local.emitir).toHaveBeenCalledTimes(2);
  });

  it('calcula limite percentual só quando há renda no período', async () => {
    await editarCategoria(categoriaId, { nome: 'Mercado', limite: { tipo: 'percentual_renda', valor: 2500 } });
    await registrarDespesa(despesa(2000));
    await registrarReceita(input({ valorCentavos: 10000, data: '2026-09-30' }));
    expect(alertas()).toEqual([]);
    await registrarReceita(input({ valorCentavos: 10000 }));
    expect(alertas()[0]).toMatchObject({ tipo: 'aproximacao', limite_centavos: 2500 });
  });

  it('ignora despesas sem categoria e categorias sem limite, mas aceita categorias padrão com limite', async () => {
    await registrarDespesa(despesa(20000, { categoriaId: null }));
    await editarCategoria(categoriaId, { nome: 'Mercado', limite: null });
    await registrarDespesa(despesa(20000));
    expect(alertas()).toEqual([]);

    await semearCategoriasPadrao();
    const padrao = banco.sqlite.prepare('SELECT id, nome FROM categorias WHERE padrao = 1 LIMIT 1')
      .get() as { id: string; nome: string };
    await editarCategoria(padrao.id, { nome: padrao.nome, limite: { tipo: 'valor', valor: 1000 } });
    await registrarDespesa(despesa(800, { categoriaId: padrao.id }));
    expect(alertas()[0]).toMatchObject({ tipo: 'aproximacao', ref_id: padrao.id });
  });

  it('recalcula o limite editado e remove pendências ao excluir categoria ou despesa', async () => {
    await registrarDespesa(despesa(5000));
    const id = banco.despesas()[0].id;
    await editarCategoria(categoriaId, { nome: 'Mercado', limite: { tipo: 'valor', valor: 5000 } });
    expect(alertas()[0]).toMatchObject({ tipo: 'aproximacao', limite_centavos: 5000 });
    await excluirDespesa(id);
    expect(alertas()).toEqual([]);
    await registrarDespesa(despesa(6000));
    expect(alertas()[0]).toMatchObject({ tipo: 'ultrapassagem' });
    await excluirCategoria(categoriaId);
    expect(alertas()).toEqual([]);
  });

  describe('preferência "limite" do UC14 (RF58)', () => {
    it('sem escolha gravada, começa desligada e não emite (D25)', async () => {
      banco.sqlite.exec('DELETE FROM preferencias_notificacao');
      const local = notificador();
      await registrarDespesa(despesa(8000));
      await expect(emitirAlertasPendentes(local)).resolves.toBe(false);
      expect(local.emitir).not.toHaveBeenCalled();
      expect(local.disponivel).not.toHaveBeenCalled();
    });

    it('desligada, vale para os dois tipos, mantém o consumo e não guarda avisos para depois (FA06)', async () => {
      const local = notificador();
      await notificationPreferences.definir('limite', false);
      await registrarDespesa(despesa(8000));
      await registrarDespesa(despesa(11000, { data: '2026-09-16' }));
      await emitirAlertasPendentes(local);
      expect(banco.despesas()).toHaveLength(2);

      await notificationPreferences.definir('limite', true);
      await emitirAlertasPendentes(local);
      expect(local.emitir).not.toHaveBeenCalled();

      // A escolha vale a partir da próxima avaliação.
      await registrarDespesa(despesa(2001));
      await emitirAlertasPendentes(local);
      expect(local.emitir.mock.calls.map(([, titulo]) => titulo)).toEqual(ULTRAPASSADO);
    });

    it('a preferência "conquistas" não interfere nos avisos de limite', async () => {
      const local = notificador();
      await notificationPreferences.definir('conquistas', false);
      await registrarDespesa(despesa(8000));
      await emitirAlertasPendentes(local);
      expect(local.emitir).toHaveBeenCalledTimes(1);
    });

    it('desligada no meio da emissão, interrompe os avisos restantes', async () => {
      const local = notificador();
      await registrarDespesa(despesa(8000));
      await registrarDespesa(despesa(8000, { data: '2026-09-16' }));
      local.emitir.mockImplementationOnce(async () => {
        await notificationPreferences.definir('limite', false);
      });
      await expect(emitirAlertasPendentes(local)).resolves.toBe(true);
      expect(local.emitir).toHaveBeenCalledTimes(1);
    });

    it('usa a escolha do dono da sessão e não descarta avisos de outro dono (RNF03)', async () => {
      const local = notificador();
      await registrarDespesa(despesa(8000));
      try {
        definirSessao({ status: 'ativa', uid: 'ana', email: 'ana@exemplo.com' });
        await emitirAlertasPendentes(local);
        expect(local.emitir).not.toHaveBeenCalled();
        expect(alertas()).toHaveLength(1);
      } finally {
        definirSessao({ status: 'sem-sessao' });
      }
      await emitirAlertasPendentes(local);
      expect(local.emitir).toHaveBeenCalledTimes(1);
    });

    it('falha ao ler a preferência não emite nem descarta o aviso', async () => {
      const local = notificador();
      await registrarDespesa(despesa(8000));
      const ler = jest.spyOn(notificationPreferences, 'listar').mockRejectedValueOnce(new Error('falha'));
      try {
        await expect(emitirAlertasPendentes(local)).rejects.toThrow('falha');
      } finally {
        ler.mockRestore();
      }
      expect(alertas()).toHaveLength(1);
      await emitirAlertasPendentes(local);
      expect(local.emitir).toHaveBeenCalledTimes(1);
    });
  });

  describe('metas de gasto (RN03, RN22)', () => {
    const meta = (extra: Partial<MetaInput> = {}): MetaInput => ({
      objetivo: 'Economizar', tipo: 'gasto', valorAlvoCentavos: 10_000, prazo: '2026-12-15', ...extra,
    });
    const semCategoria = (valor: number, extra: Partial<DespesaInput> = {}) =>
      despesa(valor, { categoriaId: null, ...extra });

    beforeEach(() => fixarHoje('2026-10-10'));
    afterEach(restaurarTempo);

    it('avisa em 80% e acima de 100% do total de despesas, identificando a meta na mensagem', async () => {
      const local = notificador();
      const id = await criarMeta(meta());
      await editarCategoria(categoriaId, { nome: 'Mercado', limite: null });
      await registrarDespesa(despesa(5000));
      await registrarDespesa(semCategoria(2999));
      expect(alertas()).toEqual([]);

      await registrarDespesa(semCategoria(1));
      expect(alertas()).toEqual([expect.objectContaining({ tipo: 'aproximacao', ref_id: id, gasto_centavos: 8000 })]);
      await registrarDespesa(semCategoria(2000));
      expect(alertas()).toHaveLength(1);
      await emitirAlertasPendentes(local);
      await registrarDespesa(semCategoria(1));
      await emitirAlertasPendentes(local);

      expect(local.emitir.mock.calls.map(([, titulo]) => titulo)).toEqual([...PROXIMO, ...ULTRAPASSADO]);
      expect(local.emitir.mock.calls[0][2]).toMatch(/^Meta de gasto Economizar \(2026-10\): gasto de R\$\s100,00 de um limite de R\$\s100,00\.$/);
    });

    it('a meta e a categoria avisam de forma independente', async () => {
      const local = notificador();
      await criarMeta(meta({ valorAlvoCentavos: 20_000 }));
      await registrarDespesa(despesa(8000));
      await registrarDespesa(semCategoria(8000));
      await emitirAlertasPendentes(local);
      expect(local.emitir.mock.calls.map(([, , mensagem]) => mensagem.split(' (')[0]).sort())
        .toEqual(['Categoria Mercado', 'Meta de gasto Economizar']);
    });

    it('segue a regra de nova travessia e avalia cada mês em separado', async () => {
      const local = notificador();
      await criarMeta(meta());
      await registrarDespesa(semCategoria(8000));
      await registrarDespesa(semCategoria(8000, { data: '2026-11-05' }));
      await emitirAlertasPendentes(local);
      const { id } = banco.despesas()[0];
      await editarDespesa(id, semCategoria(7000));
      await editarDespesa(id, semCategoria(8000));
      await emitirAlertasPendentes(local);
      expect(local.emitir).toHaveBeenCalledTimes(3);
    });

    it('considera só as despesas dentro da vigência', async () => {
      await criarMeta(meta());
      await registrarDespesa(semCategoria(20_000, { data: '2026-10-09' }));
      await registrarDespesa(semCategoria(20_000, { data: '2026-12-16' }));
      expect(alertas()).toEqual([]);
      await registrarDespesa(semCategoria(8000, { data: '2026-12-15' }));
      expect(alertas()).toEqual([expect.objectContaining({ tipo: 'aproximacao', periodo: '2026-12', gasto_centavos: 8000 })]);
    });

    it('criar a meta ou mudar o valor alvo também provoca a travessia', async () => {
      await registrarDespesa(semCategoria(8500));
      const id = await criarMeta(meta());
      expect(alertas().map((a) => a.tipo)).toEqual(['aproximacao']);
      await editarMeta(id, meta({ valorAlvoCentavos: 8000 }));
      expect(alertas()).toEqual([expect.objectContaining({ tipo: 'ultrapassagem', limite_centavos: 8000 })]);
      await editarMeta(id, meta({ valorAlvoCentavos: 50_000 }));
      expect(alertas()).toEqual([]);
    });

    it('mudar o prazo recalcula o consumo da vigência', async () => {
      const id = await criarMeta(meta());
      await registrarDespesa(semCategoria(9000, { data: '2026-12-10' }));
      expect(alertas()).toHaveLength(1);
      await editarMeta(id, meta({ prazo: '2026-12-01' }));
      expect(alertas()).toEqual([]);
    });

    it('excluir a meta descarta os avisos ainda não apresentados e mantém as despesas', async () => {
      const local = notificador();
      const id = await criarMeta(meta());
      await registrarDespesa(semCategoria(8000));
      await excluirMeta(id);
      await emitirAlertasPendentes(local);
      expect(alertas()).toEqual([]);
      expect(local.emitir).not.toHaveBeenCalled();
      expect(banco.despesas()).toHaveLength(1);
    });

    it('descarta o aviso pendente de uma meta excluída em outro aparelho', async () => {
      const local = notificador();
      const id = await criarMeta(meta());
      await registrarDespesa(semCategoria(8000));
      banco.sqlite.prepare("UPDATE metas SET excluido_em = '2026-10-16' WHERE id = ?").run(id);
      await emitirAlertasPendentes(local);
      expect(local.emitir).not.toHaveBeenCalled();
      expect(alertas()).toEqual([]);
    });

    it('metas de investimento e metas sem início não avisam', async () => {
      await criarMeta(meta({ tipo: 'investimento', valorAcumuladoCentavos: 9000 }));
      const id = await criarMeta(meta());
      banco.sqlite.prepare('UPDATE metas SET inicio = NULL WHERE id = ?').run(id);
      await registrarDespesa(semCategoria(8000));
      expect(alertas()).toEqual([]);
    });

    it('com o tipo "limite" desligado, a meta não avisa', async () => {
      const local = notificador();
      await notificationPreferences.definir('limite', false);
      await criarMeta(meta());
      await registrarDespesa(semCategoria(8000));
      await emitirAlertasPendentes(local);
      expect(local.emitir).not.toHaveBeenCalled();
    });
  });

  it('remove um alerta já emitido ao excluir a categoria', async () => {
    await registrarDespesa(despesa(8000));
    await emitirAlertasPendentes(notificador());
    expect(alertas()[0].emitido_em).toEqual(expect.any(String));

    await excluirCategoria(categoriaId);

    expect(alertas()).toEqual([]);
    expect(banco.despesas()[0].categoria_id).toBeNull();
  });

  it.each([1, 2])('salva a despesa se a consulta de consumo %i falhar (EX02)', async (etapa) => {
    const db = await getDb();
    const ler = db.getAllAsync.bind(db);
    let chamadas = 0;
    const consulta = jest.spyOn(db, 'getAllAsync').mockImplementation(async (sql, ...params) => {
      if (sql.includes('WITH gastos AS') && ++chamadas === etapa) throw new Error('Consumo indisponível');
      return ler(sql, ...params);
    });
    const aviso = jest.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      await registrarDespesa(despesa(8000));
      expect(banco.despesas()).toHaveLength(1);
      expect(alertas()).toEqual([]);
      expect(aviso).toHaveBeenCalledTimes(1);
    } finally {
      consulta.mockRestore();
      aviso.mockRestore();
    }
  });

  it.each([5000, 9000])('revalida o alerta de 80%% após editar o gasto para %i centavos (EX02)', async (gasto) => {
    await registrarDespesa(despesa(8000));
    const id = banco.despesas()[0].id;
    const local = notificador();
    const db = await getDb();
    const ler = db.getAllAsync.bind(db);
    let chamadas = 0;
    const consulta = jest.spyOn(db, 'getAllAsync').mockImplementation(async (sql, ...params) => {
      if (sql.includes('WITH gastos AS') && ++chamadas >= 2) throw new Error('Consumo indisponível');
      return ler(sql, ...params);
    });
    const aviso = jest.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      await editarDespesa(id, despesa(gasto));
      expect(banco.despesas()[0].valor_centavos).toBe(gasto);
      expect(alertas()[0]).toMatchObject({ gasto_centavos: 8000, emitido_em: null });

      await expect(emitirAlertasPendentes(local)).resolves.toBe(false);
      expect(local.emitir).not.toHaveBeenCalled();
      expect(alertas()[0].emitido_em).toBeNull();
      expect(aviso).toHaveBeenCalledTimes(2);
    } finally {
      consulta.mockRestore();
      aviso.mockRestore();
    }

    if (gasto === 5000) {
      await expect(emitirAlertasPendentes(local)).resolves.toBe(false);
      expect(local.emitir).not.toHaveBeenCalled();
      expect(alertas()).toEqual([]);
    } else {
      await expect(emitirAlertasPendentes(local)).resolves.toBe(true);
      expect(local.emitir).toHaveBeenCalledTimes(1);
      expect(local.emitir.mock.calls[0][2]).toMatch(/90,00/);
      expect(alertas()[0]).toMatchObject({ gasto_centavos: 9000, emitido_em: expect.any(String) });
    }
  });

  it('reverte a despesa se a gravação da pendência falha', async () => {
    banco.sqlite.exec(`
      CREATE TRIGGER falhar_alerta BEFORE INSERT ON alertas
      BEGIN SELECT RAISE(ABORT, 'falha'); END;
    `);
    await expect(registrarDespesa(despesa(8000))).rejects.toThrow();
    expect(alertas()).toEqual([]);
    expect(banco.despesas()).toEqual([]);
  });

  it('preserva a despesa e deixa emitido_em nulo quando a notificação falha', async () => {
    await registrarDespesa(despesa(8000));
    const local = notificador();
    local.emitir.mockRejectedValueOnce(new Error('Falha do sistema'));
    await expect(emitirAlertasPendentes(local)).rejects.toThrow('Falha do sistema');
    expect(banco.despesas()).toHaveLength(1);
    expect(alertas()[0].emitido_em).toBeNull();
    await emitirAlertasPendentes(local);
    expect(alertas()[0].emitido_em).toEqual(expect.any(String));
    await emitirAlertasPendentes(local);
    expect(local.emitir).toHaveBeenCalledTimes(2);
  });
});
