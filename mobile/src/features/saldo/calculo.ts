import { corAbaixoDasFaixas, faixas, indicadorSemReceitas } from './config';

type TotaisMensais = {
  receitas: number;
  despesas: number;
};

type SaldoInicial = {
  mes: string;
  centavos: number;
};

export function calcularSaldo({ receitas, despesas }: TotaisMensais) {
  return receitas - despesas;
}

export type ResultadoMensal = { mes: string; resultado: number };

export type Saldos = { saldoAnterior: number | null; saldoAcumulado: number | null };

/**
 * RN16. O saldo anterior é o saldo acumulado no fim do mês anterior; o saldo
 * acumulado soma o saldo anterior ao resultado do mês (RN15).
 *
 * `anteriores` traz o resultado de cada mês com lançamentos antes de `mes`.
 * Com saldo inicial, só contam os meses a partir do mês de referência; antes
 * dele não há saldo anterior nem acumulado. Sem saldo inicial e sem meses
 * anteriores, não há saldo anterior e o acumulado é o próprio resultado.
 */
export function calcularSaldos(
  mes: string,
  resultadoDoMes: number,
  anteriores: ResultadoMensal[],
  inicial: SaldoInicial | null,
): Saldos {
  if (inicial && mes < inicial.mes) return { saldoAnterior: null, saldoAcumulado: null };
  const considerados = anteriores.filter((item) => item.mes < mes && (!inicial || item.mes >= inicial.mes));
  if (!inicial && considerados.length === 0) return { saldoAnterior: null, saldoAcumulado: resultadoDoMes };
  const saldoAnterior = considerados.reduce((total, item) => total + item.resultado, inicial?.centavos ?? 0);
  return { saldoAnterior, saldoAcumulado: saldoAnterior + resultadoDoMes };
}

export function indicadorSaldo(saldo: number, receitas: number) {
  if (receitas === 0) return indicadorSemReceitas;

  const proporcao = saldo / receitas;
  const faixa = faixas.find(({ limite, inclusivo }) =>
    inclusivo ? proporcao >= limite : proporcao > limite,
  );
  const percentual = new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(proporcao);

  return {
    cor: faixa?.cor ?? corAbaixoDasFaixas,
    texto: saldo < 0 ? 'Saldo negativo' : `${percentual} da receita disponível`,
  };
}
