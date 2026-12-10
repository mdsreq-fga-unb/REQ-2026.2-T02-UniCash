jest.unmock('@/db/database');
jest.mock('@/db/migrations', () => ({ migrarSeNecessario: jest.fn() }));
jest.mock('@/lib/firebase', () => ({ auth: { currentUser: null, authStateReady: jest.fn(async () => {}) } }));

const mockEventos: string[] = [];
jest.mock('expo-sqlite', () => ({
  openDatabaseAsync: jest.fn(async () => ({
    execAsync: jest.fn(),
    withExclusiveTransactionAsync: jest.fn(async (tarefa: (txn: unknown) => Promise<void>) => {
      const txn = { execAsync: jest.fn(async (sql: string) => { mockEventos.push(sql.trim()); }) };
      await tarefa(txn);
    }),
  })),
  deleteDatabaseAsync: jest.fn(),
}));

import { getDbLocal } from '@/db/database';

describe('Transações exclusivas no aparelho', () => {
  beforeEach(() => { mockEventos.length = 0; });

  it('esperam o lock e rodam uma de cada vez, mesmo disparadas juntas', async () => {
    const db = await getDbLocal();
    let liberarPrimeira!: () => void;
    const primeiraPausada = new Promise<void>((r) => { liberarPrimeira = r; });

    const primeira = db.withExclusiveTransactionAsync(async () => {
      mockEventos.push('primeira:início');
      await primeiraPausada;
      mockEventos.push('primeira:fim');
    });
    const segunda = db.withExclusiveTransactionAsync(async () => { mockEventos.push('segunda'); });

    await new Promise((r) => setTimeout(r, 0));
    expect(mockEventos).not.toContain('segunda');

    liberarPrimeira();
    await Promise.all([primeira, segunda]);
    expect(mockEventos).toEqual([
      'PRAGMA busy_timeout = 5000;', 'UPDATE categorias SET id = id WHERE 0;', 'primeira:início', 'primeira:fim',
      'PRAGMA busy_timeout = 5000;', 'UPDATE categorias SET id = id WHERE 0;', 'segunda',
    ]);
  });

  it('uma transação que falha não trava a fila', async () => {
    const db = await getDbLocal();
    await expect(db.withExclusiveTransactionAsync(async () => { throw new Error('falhou'); })).rejects.toThrow('falhou');
    await db.withExclusiveTransactionAsync(async () => { mockEventos.push('depois'); });
    expect(mockEventos).toContain('depois');
  });
});
