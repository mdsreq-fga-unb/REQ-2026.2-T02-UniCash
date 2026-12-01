import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';

import { PrimeirosPassos } from '@/components/onboarding/PrimeirosPassos';
import { DDL_PREFERENCIAS_LOCAIS } from '@/db/schema';
import { instalarBanco, type BancoFalso } from '../helpers/fakeDb';

jest.mock('expo-router', () => require('../helpers/expoRouterMock'));

let banco: BancoFalso;
beforeEach(() => {
  jest.clearAllMocks();
  banco = instalarBanco();
  banco.sqlite.exec(DDL_PREFERENCIAS_LOCAIS);
});

function inserirDespesa() {
  banco.sqlite.prepare(`INSERT INTO despesas
    (id, valor_centavos, data, titulo, criado_em, atualizado_em)
    VALUES ('d1', 1000, '2026-11-01', 'Lanche', 't', 't')`).run();
}

describe('Primeiros passos (onboarding no uso)', () => {
  it('mostra o progresso e leva ao passo pendente', async () => {
    inserirDespesa();
    await render(<PrimeirosPassos />);
    expect(await screen.findByText('1 de 3')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Registrar sua primeira despesa, concluído' })).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Registrar sua primeira receita' }));
    expect(router.push).toHaveBeenCalledWith('/receitas/nova');
  });

  it('"Dispensar" esconde e não volta a aparecer', async () => {
    const { unmount } = await render(<PrimeirosPassos />);
    await fireEvent.press(await screen.findByRole('button', { name: 'Dispensar' }));
    expect(screen.queryByText('Primeiros passos')).toBeNull();
    unmount();

    await render(<PrimeirosPassos />);
    await waitFor(() => expect(screen.queryByText('Primeiros passos')).toBeNull());
  });
});
