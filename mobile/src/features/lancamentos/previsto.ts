import { hojeISO } from '@/features/receitas/dates';

/**
 * D32. Um lançamento com data posterior à data atual é previsto e passa a ser
 * realizado na sua data. Ele já conta no mês da data (RN12); aqui só se decide
 * como apresentá-lo.
 */
export function ehPrevisto(dataISO: string, hoje: string = hojeISO()): boolean {
  return dataISO > hoje;
}
