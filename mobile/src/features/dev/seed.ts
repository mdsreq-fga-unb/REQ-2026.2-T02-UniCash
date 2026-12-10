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

type ItemReceita = [titulo: string, valor: number, dia: number];
type ItemDespesa = [titulo: string, valor: number, dia: number, categoria: SlugCategoriaPadrao, fixa: boolean, essencial: boolean];

/** Lançamentos de todo mês: bolsa, ajuda da família e o custo de vida básico. */
const RECEITAS_FIXAS: ItemReceita[] = [
  ['Bolsa de estágio', 1200, 5],
  ['Ajuda da família', 300, 10],
];
const DESPESAS_FIXAS: ItemDespesa[] = [
  ['Aluguel da república', 450, 6, 'casa', true, true],
  ['Passe de ônibus', 92, 3, 'mobilidade', true, true],
  ['Mercado', 210, 8, 'alimentacao', false, true],
  ['Bandejão', 64, 15, 'alimentacao', false, true],
  ['Internet da república', 40, 9, 'casa', true, true],
];

/**
 * História de cada mês, do mais antigo (8 meses atrás) ao atual (0). Há meses bons, meses que
 * fecham no limite e meses no vermelho, para testar selos, alertas, gráficos e listas.
 */
const MESES: { atras: number; receitas: ItemReceita[]; despesas: ItemDespesa[] }[] = [
  { // Começo animado: freela e reserva em dia.
    atras: 8,
    receitas: [['Freela de design', 400, 18]],
    despesas: [['Guardar na reserva', 150, 7, 'reserva_financeira', true, false], ['Cinema', 28, 24, 'lazer', false, false]],
  },
  { // Mês comum, sobra pouco.
    atras: 7,
    receitas: [],
    despesas: [['Livros da disciplina', 140, 12, 'estudos', false, true], ['Lanche', 45, 21, 'alimentacao', false, false]],
  },
  { // No vermelho: dentista e conserto do notebook no mesmo mês.
    atras: 6,
    receitas: [],
    despesas: [
      ['Dentista', 420, 11, 'saude', false, true],
      ['Conserto do notebook', 380, 19, 'estudos', false, true],
      ['Delivery', 62, 23, 'alimentacao', false, false],
    ],
  },
  { // Fecha no verde por pouco: muitos gastos pequenos.
    atras: 5,
    receitas: [],
    despesas: [
      ['Delivery', 58, 4, 'alimentacao', false, false],
      ['Aplicativo de transporte', 74, 13, 'mobilidade', false, false],
      ['Tênis novo', 145, 10, 'lazer', false, false],
      ['Presente de aniversário', 120, 17, 'lazer', false, false],
      ['Barzinho', 95, 22, 'lazer', false, false],
      ['Farmácia', 48, 26, 'saude', false, true],
      ['Material de desenho', 82, 27, 'estudos', false, true],
    ],
  },
  { // Recupera: freela e volta a guardar.
    atras: 4,
    receitas: [['Freela de design', 350, 20]],
    despesas: [['Guardar na reserva', 100, 7, 'reserva_financeira', true, false], ['Cinema', 28, 25, 'lazer', false, false]],
  },
  { // No vermelho: viagem de feriado no impulso.
    atras: 3,
    receitas: [],
    despesas: [
      ['Viagem de feriado', 640, 14, 'lazer', false, false],
      ['Delivery', 70, 16, 'alimentacao', false, false],
      ['Farmácia', 35, 20, 'saude', false, true],
    ],
  },
  { // Mês apertado mas positivo: monitoria ajuda.
    atras: 2,
    receitas: [['Monitoria', 250, 15]],
    despesas: [
      ['Inscrição em congresso', 180, 9, 'estudos', false, true],
      ['Lanche', 38, 21, 'alimentacao', false, false],
      ['Cinema', 28, 24, 'lazer', false, false],
    ],
  },
  { // Bom mês: guarda e quita o curso de inglês.
    atras: 1,
    receitas: [['Freela de design', 350, 18]],
    despesas: [['Guardar na reserva', 100, 7, 'reserva_financeira', true, false], ['Farmácia', 37.4, 17, 'saude', false, true]],
  },
  { // Mês atual: estourando alimentação e quase no limite de lazer.
    atras: 0,
    receitas: [],
    despesas: [
      ['Mercado do mês', 60, 2, 'alimentacao', false, true],
      ['Pizza com amigos', 55, 4, 'alimentacao', false, false],
      ['Delivery', 48, 5, 'alimentacao', false, false],
      ['Show na universidade', 85, 6, 'lazer', false, false],
      ['Aplicativo de transporte', 30, 7, 'mobilidade', false, false],
    ],
  },
];

/**
 * Dados de exemplo para testar o app (somente em desenvolvimento): nove meses de receitas e
 * despesas com altos e baixos, e metas em todas as situações — concluídas, em dia, paradas,
 * atrasadas e limites de gasto folgados, quase no fim e estourados.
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

  for (const mes of MESES) {
    for (const [titulo, valor, d] of [...RECEITAS_FIXAS, ...mes.receitas]) {
      await registrarReceita({
        data: dia(mes.atras, d), titulo, valorCentavos: reais(valor), descricao: null, recorrencia: null,
      });
      receitas += 1;
    }
    // No mês atual, só o que já venceu: aluguel, passe e internet; o mercado vem nos lançamentos do mês.
    const fixas = mes.atras === 0 ? DESPESAS_FIXAS.filter(([, , , slug]) => slug !== 'alimentacao') : DESPESAS_FIXAS;
    for (const [titulo, valor, d, slug, fixa, essencial] of [...fixas, ...mes.despesas]) {
      const dados: DespesaInput = {
        data: dia(mes.atras, d), titulo, valorCentavos: reais(valor), descricao: null,
        categoriaId: categoria(slug), fixaOuVariavel: fixa ? 'fixa' : 'variavel', essencial: essencial ? 1 : 0,
        recorrencia: null,
      };
      await registrarDespesa(dados);
      despesas += 1;
    }
  }

  const prazo = (meses: number) => adicionarMeses(hoje, meses);
  const investimento = async (objetivo: string, alvo: number, guardado: number, meses: number) => {
    const id = await criarMeta({
      objetivo, tipo: 'investimento', valorAlvoCentavos: reais(alvo),
      prazo: prazo(meses), categoriaId: null, valorAcumuladoCentavos: reais(guardado),
    });
    metas += 1;
    return id;
  };

  // Concluídas: rendem a "Primeira meta concluída" e pontos.
  await investimento('Fone de ouvido', 250, 250, 1);
  await investimento('Curso de inglês', 600, 600, 2);
  // Em andamento, num bom ritmo.
  const reserva = await investimento('Reserva de emergência', 3000, 300, 10);
  await adicionarValorGuardado(reserva, reais(150));
  // Parada: quase nada guardado para um objetivo grande.
  await investimento('Notebook novo', 4000, 120, 12);
  // Atrasada: prazo perto e pouco dinheiro guardado.
  await investimento('Viagem de formatura', 2500, 180, 2);
  // Sem nada guardado ainda.
  await investimento('Bicicleta', 900, 0, 8);

  const limites: [string, SlugCategoriaPadrao, number][] = [
    ['Limite de alimentação', 'alimentacao', 150], // estourado no mês atual
    ['Limite de lazer', 'lazer', 95], // quase no fim
    ['Limite de transporte', 'mobilidade', 250], // folgado
  ];
  for (const [objetivo, slug, alvo] of limites) {
    const categoriaId = categoria(slug);
    if (!categoriaId) continue;
    await criarMeta({
      objetivo, tipo: 'gasto', valorAlvoCentavos: reais(alvo),
      prazo: prazo(6), categoriaId, valorAcumuladoCentavos: null,
    });
    metas += 1;
  }

  await gravarMarca(MARCA_SEED);
  avisarBaseAtualizada();
  return { receitas, despesas, metas };
}

export function dadosDeExemploCarregados(): Promise<boolean> {
  return marcaGravada(MARCA_SEED);
}
