import { calcularSaldo, calcularSaldos, indicadorSaldo } from '@/features/saldo/calculo';
import { formatarBRL } from '@/features/receitas/money';

describe('saldo mensal', () => {
  const mes = (m: string, resultado: number) => ({ mes: m, resultado });

  it('calcula o resultado do mês como receitas menos despesas (RN15)', () => {
    expect(calcularSaldo({ receitas: 245000, despesas: 116550 })).toBe(128450);
    expect(calcularSaldo({ receitas: 0, despesas: 0 })).toBe(0);
    expect(formatarBRL(calcularSaldo({ receitas: 100, despesas: 205 }))).toBe('−R$ 1,05');
  });

  it('sem saldo inicial e sem meses anteriores: sem saldo anterior e acumulado igual ao resultado', () => {
    expect(calcularSaldos('2026-11', 500, [], null)).toEqual({ saldoAnterior: null, saldoAcumulado: 500 });
  });

  it('sem saldo inicial: soma os resultados de todos os meses anteriores com lançamentos', () => {
    const anteriores = [mes('2026-08', 1000), mes('2026-09', -300), mes('2026-10', 250)];
    expect(calcularSaldos('2026-11', 100, anteriores, null)).toEqual({ saldoAnterior: 950, saldoAcumulado: 1050 });
  });

  it('no mês de referência o saldo anterior é o saldo inicial', () => {
    const inicial = { mes: '2026-10', centavos: -300 };
    expect(calcularSaldos('2026-10', 200, [mes('2026-09', 900)], inicial))
      .toEqual({ saldoAnterior: -300, saldoAcumulado: -100 });
  });

  it('depois da referência acumula o saldo inicial e os resultados desde a referência', () => {
    const inicial = { mes: '2026-10', centavos: -300 };
    const anteriores = [mes('2026-09', 900), mes('2026-10', 200), mes('2026-11', 50)];
    expect(calcularSaldos('2026-12', 10, anteriores, inicial)).toEqual({ saldoAnterior: -50, saldoAcumulado: -40 });
  });

  it('antes do mês de referência não há saldo anterior nem acumulado', () => {
    const inicial = { mes: '2026-10', centavos: -300 };
    expect(calcularSaldos('2026-09', 900, [mes('2026-08', 10)], inicial))
      .toEqual({ saldoAnterior: null, saldoAcumulado: null });
  });

  it('resultado negativo com saldo acumulado positivo', () => {
    expect(calcularSaldos('2026-11', -400, [mes('2026-10', 1000)], null))
      .toEqual({ saldoAnterior: 1000, saldoAcumulado: 600 });
  });

  it('ignora meses posteriores ao mês apresentado', () => {
    expect(calcularSaldos('2026-11', 0, [mes('2026-10', 100), mes('2026-12', 999)], null))
      .toEqual({ saldoAnterior: 100, saldoAcumulado: 100 });
  });

  it('exibe o percentual com uma casa decimal sem alterar a faixa', () => {
    expect(indicadorSaldo(52, 100).texto).toBe('52,0% da receita disponível');
    expect(indicadorSaldo(8001, 10000)).toEqual({
      cor: '#854D0E',
      texto: '80,0% da receita disponível',
    });
  });

  it.each([
    [91, 100, '#166534'],
    [90, 100, '#854D0E'],
    [81, 100, '#854D0E'],
    [80, 100, '#9A3412'],
    [52, 100, '#9A3412'],
    [50, 100, '#9A3412'],
    [49, 100, '#B91C1C'],
    [0, 100, '#B91C1C'],
    [-1, 100, '#B91C1C'],
    [0, 0, '#171717'],
    [-1, 0, '#171717'],
  ])('usa a faixa correta para saldo %i e receitas %i', (saldo, receitas, cor) => {
    expect(indicadorSaldo(saldo, receitas).cor).toBe(cor);
  });
});
