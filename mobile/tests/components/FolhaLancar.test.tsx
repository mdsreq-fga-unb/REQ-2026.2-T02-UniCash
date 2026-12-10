import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';

import { FolhaLancar } from '@/components/lancar/FolhaLancar';

jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

describe('FolhaLancar', () => {
  it('fechada, não mostra as opções', async () => {
    await render(<FolhaLancar visivel={false} onFechar={jest.fn()} onEscolher={jest.fn()} />);
    expect(screen.queryByText('O que você quer registrar?')).toBeNull();
  });

  it('aberta, oferece despesa primeiro e receita depois, com retorno tátil ao escolher', async () => {
    const onEscolher = jest.fn();
    await render(<FolhaLancar visivel onFechar={jest.fn()} onEscolher={onEscolher} />);

    const opcoes = screen.getAllByRole('button', { name: /^Registrar / });
    expect(opcoes.map((opcao) => opcao.props.accessibilityLabel)).toEqual(['Registrar despesa', 'Registrar receita']);

    await fireEvent.press(screen.getByRole('button', { name: 'Registrar receita' }));
    expect(onEscolher).toHaveBeenCalledWith('receita');
    expect(Haptics.impactAsync).toHaveBeenCalled();
  });

  it('"Cancelar" e o toque no véu fecham a folha', async () => {
    const onFechar = jest.fn();
    await render(<FolhaLancar visivel onFechar={onFechar} onEscolher={jest.fn()} />);

    await fireEvent.press(screen.getByText('Cancelar'));
    await fireEvent.press(screen.getByLabelText('Fechar', { includeHiddenElements: true }));
    expect(onFechar).toHaveBeenCalledTimes(2);
  });

  it('ao fechar, desmonta a folha', async () => {
    const { rerender } = await render(<FolhaLancar visivel onFechar={jest.fn()} onEscolher={jest.fn()} />);
    expect(screen.getByText('O que você quer registrar?')).toBeTruthy();

    await rerender(<FolhaLancar visivel={false} onFechar={jest.fn()} onEscolher={jest.fn()} />);
    expect(screen.queryByText('O que você quer registrar?')).toBeNull();
  });
});
