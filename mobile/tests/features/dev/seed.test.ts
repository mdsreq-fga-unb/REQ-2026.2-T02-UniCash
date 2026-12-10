import { DDL_PREFERENCIAS_LOCAIS } from '@/db/schema';
import { consultarConquistas } from '@/features/conquistas/consulta';
import { fonteMetasUc12 } from '@/features/conquistas/metas';
import { niveisDosSelos } from '@/features/conquistas/niveis';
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

  const hoje = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  it('cria nove meses de lançamentos e metas em várias situações, sem nada no futuro', async () => {
    expect(await dadosDeExemploCarregados()).toBe(false);
    const resumo = await carregarDadosDeExemplo();

    expect(resumo).toEqual({ receitas: contar('receitas'), despesas: contar('despesas'), metas: contar('metas') });
    expect(resumo.receitas).toBeGreaterThanOrEqual(18);
    expect(resumo.despesas).toBeGreaterThanOrEqual(60);
    expect(contar('metas', "tipo = 'investimento'")).toBe(6);
    expect(contar('metas', "tipo = 'gasto'")).toBe(3);
    expect(contar('metas', "tipo = 'investimento' AND valor_acumulado_centavos >= valor_alvo_centavos")).toBe(2);
    expect(contar('metas', "tipo = 'investimento' AND valor_acumulado_centavos = 0")).toBe(1);
    expect(contar('despesas', 'categoria_id IS NULL')).toBe(0);
    expect(contar('despesas', `data > '${hoje()}'`) + contar('receitas', `data > '${hoje()}'`)).toBe(0);

    const reserva = banco.sqlite.prepare("SELECT valor_acumulado_centavos AS v FROM metas WHERE objetivo = 'Reserva de emergência'").get() as { v: number };
    expect(reserva.v).toBe(45_000);
    expect(await dadosDeExemploCarregados()).toBe(true);
  });

  it('tem meses no vermelho e medalhas de bronze, prata e ouro', async () => {
    await carregarDadosDeExemplo();
    const { selos, metasConcluidas } = await consultarConquistas(fonteMetasUc12);

    const noVerde = selos.filter((s) => s.marco === 'no-verde');
    expect(noVerde).toHaveLength(6); // 8 meses fechados, 2 no vermelho
    expect(selos.some((s) => s.marco === 'primeira-meta')).toBe(true);
    expect(metasConcluidas).toBe(2);

    const niveis = new Set([...niveisDosSelos(selos).values()].map((n) => n.nivel));
    expect(niveis).toEqual(new Set(['bronze', 'prata', 'ouro']));
  });
});
