import { niveisDosSelos, textoProximoNivel } from '@/features/conquistas/niveis';
import type { Selo } from '@/features/conquistas/types';

const noVerde = (mes: string): Selo => ({
  chave: `no-verde:${mes}`,
  marco: 'no-verde',
  nome: `No verde em ${mes}`,
  descricao: 'Fechou o mês com saldo positivo',
  data: `${mes}-28`,
  referencia: { tipo: 'mes', mes, receitasCentavos: 2, despesasCentavos: 1, saldoCentavos: 1 },
});

const primeiraMeta: Selo = {
  chave: 'primeira-meta',
  marco: 'primeira-meta',
  nome: 'Primeira meta concluída',
  descricao: 'Concluiu a primeira meta financeira',
  data: '2026-05-10',
  referencia: { tipo: 'meta', metaId: 'm1', titulo: 'Notebook' },
};

describe('Níveis das medalhas', () => {
  it('"no verde" sobe de bronze para prata e ouro com os meses acumulados', () => {
    const meses = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07'];
    const niveis = niveisDosSelos([...meses].reverse().map(noVerde));
    expect(meses.map((m) => niveis.get(`no-verde:${m}`)?.nivel)).toEqual([
      'bronze', 'bronze', 'prata', 'prata', 'prata', 'ouro', 'ouro',
    ]);
    expect(niveis.get('no-verde:2026-02')).toEqual({ nivel: 'bronze', meses: 2, proximo: { nivel: 'prata', faltam: 1 } });
    expect(niveis.get('no-verde:2026-07')?.proximo).toBeUndefined();
  });

  it('conta meses acumulados, mesmo com intervalo entre eles', () => {
    const niveis = niveisDosSelos(['2025-11', '2026-02', '2026-06'].map(noVerde));
    expect(niveis.get('no-verde:2026-06')).toMatchObject({ nivel: 'prata', meses: 3 });
  });

  it('a primeira meta concluída vale ouro', () => {
    expect(niveisDosSelos([primeiraMeta]).get('primeira-meta')).toEqual({ nivel: 'ouro' });
  });

  it('explica quanto falta para o próximo metal', () => {
    const niveis = niveisDosSelos(['2026-01', '2026-02', '2026-03', '2026-04', '2026-05'].map(noVerde));
    expect(textoProximoNivel(niveis.get('no-verde:2026-02')!)).toBe('Mais 1 mês no verde para chegar à Prata.');
    expect(textoProximoNivel(niveis.get('no-verde:2026-03')!)).toBe('Mais 3 meses no verde para chegar ao Ouro.');
    expect(textoProximoNivel({ nivel: 'ouro' })).toBeNull();
  });
});
