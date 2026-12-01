import { escalaConsumo } from '@/lib/theme';

export const indicadorSemReceitas = { cor: escalaConsumo.semReferencia, texto: 'Sem receitas no mês' };
export const faixas = [
  { limite: 0.9, inclusivo: false, cor: escalaConsumo.baixo },
  { limite: 0.8, inclusivo: false, cor: escalaConsumo.atencao },
  { limite: 0.5, inclusivo: true, cor: escalaConsumo.proximo },
];
export const corAbaixoDasFaixas = escalaConsumo.acima;
