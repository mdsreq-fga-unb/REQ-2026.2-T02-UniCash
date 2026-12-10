import type { SQLiteDatabase } from 'expo-sqlite';
import { getDb } from '@/db/database';
import type { PeriodoMensal } from './periodo';
import { periodoAtualDaMeta } from './periodo';
import type { ValorRealizadoCalculator } from './progresso';
import type { Meta } from './types';

/**
 * RN22: soma todas as despesas ativas do período, de qualquer categoria ou sem
 * categoria, inclusive as previstas. Sem período, o realizado é indeterminado.
 */
export async function calcularRealizadoGasto(
  meta: Pick<Meta, 'tipo'>,
  periodo: PeriodoMensal | null,
  db?: SQLiteDatabase,
): Promise<number | null> {
  if (meta.tipo !== 'gasto' || !periodo) return null;

  const conexao = db ?? (await getDb());
  const resultado = await conexao.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(valor_centavos), 0) AS total
       FROM despesas
      WHERE excluido_em IS NULL AND data >= ? AND data <= ?`,
    [periodo.inicio, periodo.fim],
  );

  return resultado?.total ?? 0;
}

/** Investimento: o realizado é exatamente o valor acumulado declarado. */
export function calcularRealizadoInvestimento(
  meta: Pick<Meta, 'tipo' | 'valor_acumulado_centavos'>,
): number | null {
  if (meta.tipo !== 'investimento') return null;
  return meta.valor_acumulado_centavos;
}

/** Calculadora real usada pela interface. */
export const calculadoraReal: ValorRealizadoCalculator = {
  async calcular(meta, periodo) {
    if (meta.tipo === 'investimento') return calcularRealizadoInvestimento(meta);

    const periodoEfetivo = periodo ?? periodoAtualDaMeta(meta);
    return calcularRealizadoGasto(meta, periodoEfetivo);
  },
};
