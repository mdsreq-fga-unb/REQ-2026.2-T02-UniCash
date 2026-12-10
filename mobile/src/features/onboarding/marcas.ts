import { getDb } from '@/db/database';

/**
 * Marcas de onboarding guardadas no aparelho (dica já vista, checklist dispensado).
 * Usa a mesma tabela de preferências locais do tutorial.
 */
export async function marcaGravada(chave: string): Promise<boolean> {
  const db = await getDb();
  const registro = await db.getFirstAsync<{ valor: number }>(
    'SELECT valor FROM preferencias_locais WHERE chave = ?',
    [chave],
  );
  return registro?.valor === 1;
}

export async function gravarMarca(chave: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO preferencias_locais (chave, valor) VALUES (?, 1)
     ON CONFLICT (chave) DO UPDATE SET valor = excluded.valor`,
    [chave],
  );
}

export interface PrimeirosPassos {
  despesa: boolean;
  receita: boolean;
  meta: boolean;
  dispensado: boolean;
}

export const MARCA_PRIMEIROS_PASSOS = 'primeirosPassosDispensado';

/** Quais dos primeiros passos já foram dados (qualquer lançamento ou meta ativa conta). */
export async function consultarPrimeirosPassos(): Promise<PrimeirosPassos> {
  const db = await getDb();
  const existe = async (tabela: 'despesas' | 'receitas' | 'metas') => {
    const linha = await db.getFirstAsync<{ existe: number }>(
      `SELECT EXISTS (SELECT 1 FROM ${tabela} WHERE excluido_em IS NULL) AS existe`,
    );
    return linha?.existe === 1;
  };
  const [despesa, receita, meta, dispensado] = await Promise.all([
    existe('despesas'), existe('receitas'), existe('metas'), marcaGravada(MARCA_PRIMEIROS_PASSOS),
  ]);
  return { despesa, receita, meta, dispensado };
}
