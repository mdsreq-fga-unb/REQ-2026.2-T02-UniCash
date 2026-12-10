import { emitirAlertasPendentes } from '@/features/alertas/notificacoes';
import type { Alerta } from '@/features/alertas/service';
import { criarCategoria, editarCategoria, excluirCategoria, semearCategoriasPadrao } from '@/features/categorias/service';
import { consultarConsumoMensal } from '@/features/consumo/consulta';
import { lerTotaisLocais } from '@/features/consumo/sqlite';
import { editarDespesa, registrarDespesa } from '@/features/despesas/service';
import type { DespesaInput } from '@/features/despesas/types';
import { notificationPreferences } from '@/features/notificacoes/preferencias';
import { registrarReceita } from '@/features/receitas/service';
import { instalarBanco, type BancoFalso } from '../helpers/fakeDb';
import { input } from '../helpers/dados';

/** Issue #155: os serviços reais do UC06 refletem nos indicadores do UC09 e nos alertas do UC05. */
describe('UC06: recálculo de indicadores e alertas após mudanças em categorias', () => {
  let banco: BancoFalso;

  const despesa = (valorCentavos: number, categoriaId: string | null): DespesaInput => ({
    data: '2026-10-16', titulo: 'Compra', valorCentavos, categoriaId,
    descricao: null, fixaOuVariavel: null, essencial: null, recorrencia: null,
  });
  const valor = (centavos: number) => ({ tipo: 'valor' as const, valor: centavos });
  const indicador = async (id: string, mes = '2026-10') =>
    (await consultarConsumoMensal(mes, lerTotaisLocais)).find((item) => item.categoriaId === id);
  const alertas = () =>
    (banco.sqlite.prepare('SELECT * FROM alertas ORDER BY periodo, tipo').all() as Alerta[])
      .map(({ tipo, ref_id, gasto_centavos, limite_centavos }) => ({ tipo, ref_id, gasto_centavos, limite_centavos }));
  const emitir = async () => {
    const avisos: string[] = [];
    await emitirAlertasPendentes({
      disponivel: async () => true,
      emitir: async (_id, titulo, mensagem) => { avisos.push(`${titulo}: ${mensagem.split(' (')[0]}`); },
    });
    return avisos;
  };

  beforeEach(async () => {
    banco = instalarBanco();
    await notificationPreferences.definir('limite', true);
  });
  afterEach(() => banco.sqlite.close());

  describe('criar', () => {
    it('a categoria nova aparece sem consumo e sem alerta', async () => {
      const id = await criarCategoria({ nome: 'Mercado', limite: valor(10_000) });
      expect(await indicador(id)).toMatchObject({ status: 'ok', gastoCentavos: 0, consumoPercentual: 0, faixa: 'verde' });
      expect(alertas()).toEqual([]);
    });

    it('mover uma despesa já registrada para a categoria nova atualiza o indicador e o alerta', async () => {
      await registrarDespesa(despesa(8500, null));
      const id = await criarCategoria({ nome: 'Mercado', limite: valor(10_000) });
      await editarDespesa(banco.despesas()[0].id, despesa(8500, id));
      expect(await indicador(id)).toMatchObject({ consumoPercentual: 85, faixa: 'laranja' });
      expect(alertas()).toEqual([{ tipo: 'aproximacao', ref_id: id, gasto_centavos: 8500, limite_centavos: 10_000 }]);
    });
  });

  describe('editar', () => {
    let id: string;
    beforeEach(async () => {
      id = await criarCategoria({ nome: 'Mercado', limite: valor(20_000) });
      await registrarDespesa(despesa(8500, id));
    });

    it('reduzir o limite muda a faixa e gera o alerta correspondente', async () => {
      expect(await indicador(id)).toMatchObject({ consumoPercentual: 42.5, faixa: 'verde' });
      expect(alertas()).toEqual([]);

      await editarCategoria(id, { nome: 'Mercado', limite: valor(10_000) });
      expect(await indicador(id)).toMatchObject({ consumoPercentual: 85, faixa: 'laranja' });
      expect(alertas()).toEqual([expect.objectContaining({ tipo: 'aproximacao', limite_centavos: 10_000 })]);

      await editarCategoria(id, { nome: 'Mercado', limite: valor(8000) });
      expect(await indicador(id)).toMatchObject({ consumoPercentual: 106.25, faixa: 'vermelha' });
      expect(alertas()).toEqual([expect.objectContaining({ tipo: 'ultrapassagem', limite_centavos: 8000 })]);
      expect(await emitir()).toEqual(['Limite de gastos ultrapassado: Categoria Mercado']);
    });

    it('aumentar ou remover o limite descarta o alerta ainda não apresentado', async () => {
      await editarCategoria(id, { nome: 'Mercado', limite: valor(10_000) });
      await editarCategoria(id, { nome: 'Mercado', limite: valor(50_000) });
      expect(await indicador(id)).toMatchObject({ consumoPercentual: 17, faixa: 'verde' });
      expect(alertas()).toEqual([]);

      await editarCategoria(id, { nome: 'Mercado', limite: valor(10_000) });
      await editarCategoria(id, { nome: 'Mercado', limite: null });
      expect(await indicador(id)).toMatchObject({ status: 'sem_limite', gastoCentavos: 8500, faixa: null });
      expect(await emitir()).toEqual([]);
    });

    it('trocar para limite percentual usa a renda do mês', async () => {
      await editarCategoria(id, { nome: 'Mercado', limite: { tipo: 'percentual_renda', valor: 5000 } });
      expect(await indicador(id)).toMatchObject({ status: 'indisponivel' });
      expect(alertas()).toEqual([]);

      await registrarReceita(input({ valorCentavos: 20_000 }));
      expect(await indicador(id)).toMatchObject({ limiteEfetivoCentavos: 10_000, consumoPercentual: 85 });
      expect(alertas()).toEqual([expect.objectContaining({ tipo: 'aproximacao', limite_centavos: 10_000 })]);

      await editarCategoria(id, { nome: 'Mercado', limite: { tipo: 'percentual_renda', valor: 4000 } });
      expect(await indicador(id)).toMatchObject({ limiteEfetivoCentavos: 8000, faixa: 'vermelha' });
      expect(alertas()).toEqual([expect.objectContaining({ tipo: 'ultrapassagem', limite_centavos: 8000 })]);
    });

    it('renomear leva o nome novo para o indicador e para o alerta pendente', async () => {
      await editarCategoria(id, { nome: 'Mercado', limite: valor(10_000) });
      await editarCategoria(id, { nome: 'Feira', limite: valor(10_000) });
      expect(await indicador(id)).toMatchObject({ nome: 'Feira', consumoPercentual: 85 });
      expect(await emitir()).toEqual(['Limite de gastos próximo: Categoria Feira']);
    });

    it('vale também para o limite de uma categoria padrão', async () => {
      await semearCategoriasPadrao();
      const { id: padrao, nome } = banco.sqlite.prepare('SELECT id, nome FROM categorias WHERE padrao = 1 LIMIT 1')
        .get() as { id: string; nome: string };
      await registrarDespesa(despesa(9000, padrao));
      await editarCategoria(padrao, { nome, limite: valor(10_000) });
      expect(await indicador(padrao)).toMatchObject({ consumoPercentual: 90, faixa: 'laranja' });
      expect(await emitir()).toEqual([`Limite de gastos próximo: Categoria ${nome}`]);
    });

    it('não muda o indicador nem o alerta das outras categorias', async () => {
      const outra = await criarCategoria({ nome: 'Viagem', limite: valor(10_000) });
      await registrarDespesa(despesa(8000, outra));
      const antes = { indicador: await indicador(outra), alertas: alertas() };
      await editarCategoria(id, { nome: 'Mercado', limite: valor(100_000) });
      await excluirCategoria(id);
      expect({ indicador: await indicador(outra), alertas: alertas() }).toEqual(antes);
    });
  });

  describe('excluir', () => {
    it.each([
      ['pendente', false],
      ['já apresentado', true],
    ])('remove o indicador e o alerta %s e mantém a despesa sem categoria', async (_caso, apresentado) => {
      const id = await criarCategoria({ nome: 'Mercado', limite: valor(10_000) });
      await registrarDespesa(despesa(8500, id));
      if (apresentado) await emitir();
      expect(alertas()).toHaveLength(1);

      await excluirCategoria(id);
      expect(await indicador(id)).toBeUndefined();
      expect(alertas()).toEqual([]);
      expect(await emitir()).toEqual([]);
      expect(banco.despesas()).toEqual([expect.objectContaining({ categoria_id: null, valor_centavos: 8500 })]);
    });
  });

  it('falha ao gravar a categoria não altera indicadores nem alertas', async () => {
    const id = await criarCategoria({ nome: 'Mercado', limite: valor(20_000) });
    await registrarDespesa(despesa(8500, id));
    const antes = await indicador(id);
    banco.sqlite.exec("CREATE TRIGGER falha BEFORE UPDATE ON categorias BEGIN SELECT RAISE(ABORT, 'falha'); END");
    await expect(editarCategoria(id, { nome: 'Mercado', limite: valor(10_000) })).rejects.toThrow();
    await expect(excluirCategoria(id)).rejects.toThrow();
    expect(await indicador(id)).toEqual(antes);
    expect(alertas()).toEqual([]);
  });
});
