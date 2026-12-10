import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { DicaContextual } from '@/components/onboarding/DicaContextual';
import { DDL_PREFERENCIAS_LOCAIS } from '@/db/schema';
import { instalarBanco } from '../helpers/fakeDb';

beforeEach(() => {
  instalarBanco().sqlite.exec(DDL_PREFERENCIAS_LOCAIS);
});

describe('Dica contextual', () => {
  it('aparece uma vez e some para sempre após "Entendi"', async () => {
    const { unmount } = await render(<DicaContextual chave="teste" texto="Deslize para excluir." />);
    expect(await screen.findByText('Deslize para excluir.')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Entendi' }));
    expect(screen.queryByText('Deslize para excluir.')).toBeNull();
    unmount();

    await render(<DicaContextual chave="teste" texto="Deslize para excluir." />);
    await waitFor(() => expect(screen.queryByText('Deslize para excluir.')).toBeNull());
  });
});
