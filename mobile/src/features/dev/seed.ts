import { listarCategorias, semearCategoriasPadrao } from '@/features/categorias/service';
import { slugCategoriaPadrao, type SlugCategoriaPadrao } from '@/features/categorias/padroes';
import { registrarDespesa } from '@/features/despesas/service';
import type { DespesaInput } from '@/features/despesas/types';
import { adicionarValorGuardado, criarMeta } from '@/features/metas/service';
import { gravarMarca, marcaGravada } from '@/features/onboarding/marcas';
import { adicionarDias, adicionarMeses, hojeISO } from '@/features/receitas/dates';
import { registrarReceita } from '@/features/receitas/service';
import { avisarBaseAtualizada } from '@/lib/baseAtualizada';

/** Marca no aparelho para não duplicar os dados de exemplo. */
export const MARCA_SEED = 'seedDesenvolvimentoCarregado';

export interface ResumoSeed {
  receitas: number;
  despesas: number;
  metas: number;
}

const reais = (valor: number) => Math.round(valor * 100);

/**
 * Dados de exemplo para testar o app (somente em desenvolvimento): três meses de receitas e
 * despesas em todas as categorias padrão, e metas dos dois tipos — investimento (com e sem
 * valor guardado, para o aporte rápido) e limite de gasto (para alertas e consumo).
 * Usa os mesmos serviços da interface, então valida e marca tudo como pendente de sincronização.
 */
export async function carregarDadosDeExemplo(): Promise<ResumoSeed> {
  await semearCategoriasPadrao();
  const categorias = await listarCategorias();
  const porSlug = new Map<SlugCategoriaPadrao, string>();
  for (const categoria of categorias) {
    const slug = slugCategoriaPadrao(categoria);
    if (slug) porSlug.set(slug, categoria.id);
  }
  const categoria = (slug: SlugCategoriaPadrao) => porSlug.get(slug) ?? null;

  const hoje = hojeISO();
  const inicioDoMes = (mesesAtras: number) => `${adicionarMeses(hoje, -mesesAtras).slice(0, 7)}-01`;
  const dia = (mesesAtras: number, d: number) => {
    const data = adicionarDias(inicioDoMes(mesesAtras), d - 1);
    return data > hoje ? hoje : data; // nada no futuro
  };

  let receitas = 0;
  let despesas = 0;
  let metas = 0;

  for (const m of [2, 1, 0]) {
    const lancamentosReceita = [
      { titulo: 'Bolsa de estágio', valor: 1200, d: 5 },
      { titulo: 'Ajuda da família', valor: 300, d: 10 },
      ...(m !== 1 ? [{ titulo: 'Freela de design', valor: 350, d: 18 }] : []),
    ];
    for (const r of lancamentosReceita) {
      await registrarReceita({
        data: dia(m, r.d), titulo: r.titulo, valorCentavos: reais(r.valor), descricao: null, recorrencia: null,
      });
      receitas += 1;
    }

    type ItemDespesa = [titulo: string, valor: number, dia: number, categoria: SlugCategoriaPadrao, fixa: boolean, essencial: boolean];
    const lancamentosDespesa: ItemDespesa[] = [
      ['Aluguel da república', 450, 6, 'casa', true, true],
      ['Mercado', 180 + m * 25, 8, 'alimentacao', false, true],
      ['Bandejão', 64, 15, 'alimentacao', false, true],
      ['Lanche', 23.5, 21, 'alimentacao', false, false],
      ['Passe de ônibus', 92, 3, 'mobilidade', true, true],
      ...(m === 1 ? [['Livro da disciplina', 89.9, 12, 'estudos', false, true] as ItemDespesa] : []),
      ['Farmácia', 37.4, 17, 'saude', false, true],
      ['Cinema', 28, 24, 'lazer', false, false],
      ['Guardar na reserva', 100, 7, 'reserva_financeira', true, false],
    ];
    for (const [titulo, valor, d, slug, fixa, essencial] of lancamentosDespesa) {
      const dados: DespesaInput = {
        data: dia(m, d), titulo, valorCentavos: reais(valor), descricao: null,
        categoriaId: categoria(slug), fixaOuVariavel: fixa ? 'fixa' : 'variavel', essencial: essencial ? 1 : 0,
        recorrencia: null,
      };
      await registrarDespesa(dados);
      despesas += 1;
    }
  }

  const prazo = (meses: number) => adicionarMeses(hoje, meses);
  const reserva = await criarMeta({
    objetivo: 'Reserva de emergência', tipo: 'investimento', valorAlvoCentavos: reais(3000),
    prazo: prazo(10), categoriaId: null, valorAcumuladoCentavos: reais(300),
  });
  await adicionarValorGuardado(reserva, reais(150));
  await criarMeta({
    objetivo: 'Notebook novo', tipo: 'investimento', valorAlvoCentavos: reais(4000),
    prazo: prazo(12), categoriaId: null, valorAcumuladoCentavos: 0,
  });
  const alimentacao = categoria('alimentacao');
  if (alimentacao) {
    await criarMeta({
      objetivo: 'Limite de alimentação', tipo: 'gasto', valorAlvoCentavos: reais(350),
      prazo: prazo(6), categoriaId: alimentacao, valorAcumuladoCentavos: null,
    });
    metas += 1;
  }
  metas += 2;

  await gravarMarca(MARCA_SEED);
  avisarBaseAtualizada();
  return { receitas, despesas, metas };
}

export function dadosDeExemploCarregados(): Promise<boolean> {
  return marcaGravada(MARCA_SEED);
}
