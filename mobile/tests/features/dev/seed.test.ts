import { DDL_PREFERENCIAS_LOCAIS } from '@/db/schema';
import { carregarDadosDeExemplo, dadosDeExemploCarregados } from '@/features/dev/seed';
import { instalarBanco, type BancoFalso } from '../../helpers/fakeDb';

describe('Dados de exemplo (desenvolvimento)', () => {
  let banco: BancoFalso;
  beforeEach(() => {
    banco = instalarBanco();
    banco.sqlite.exec(DDL_PREFERENCIAS_LOCAIS);
  });

  const contar = (tabela: string, onde = '1 = 1') =>
    (banco.sqlite.prepare(`SELECT COUNT(*) AS n FROM ${tabela} WHERE excluido_em IS NULL AND ${onde}`).get() as { n: number }).n;

  it('cria três meses de lançamentos e metas dos dois tipos, sem nada no futuro', async () => {
    expect(await dadosDeExemploCarregados()).toBe(false);
    const resumo = await carregarDadosDeExemplo();

    expect(resumo).toEqual({ receitas: contar('receitas'), despesas: contar('despesas'), metas: contar('metas') });
    expect(resumo.receitas).toBeGreaterThanOrEqual(8);
    expect(resumo.despesas).toBeGreaterThanOrEqual(24);
    expect(contar('metas', "tipo = 'investimento'")).toBe(2);
    expect(contar('metas', "tipo = 'gasto'")).toBe(1);
    expect(contar('despesas', 'categoria_id IS NULL')).toBe(0);

    const hoje = new Date().toISOString().slice(0, 10);
    expect(contar('despesas', `data > '${hoje}'`) + contar('receitas', `data > '${hoje}'`)).toBe(0);

    const reserva = banco.sqlite.prepare("SELECT valor_acumulado_centavos AS v FROM metas WHERE objetivo = 'Reserva de emergência'").get() as { v: number };
    expect(reserva.v).toBe(45_000);
    expect(await dadosDeExemploCarregados()).toBe(true);
  });
});
