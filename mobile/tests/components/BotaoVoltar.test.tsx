import { fireEvent, render, screen } from '@testing-library/react-native';

import { BotaoVoltar } from '@/components/ui/BotaoVoltar';
import { router } from '../helpers/expoRouterMock';

jest.mock('expo-router', () => require('../helpers/expoRouterMock'));

beforeEach(() => jest.clearAllMocks());

describe('BotaoVoltar', () => {
  it('volta para a tela anterior', async () => {
    await render(<BotaoVoltar />);
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar' }));
    expect(router.back).toHaveBeenCalledTimes(1);
  });

  it('sem histórico (aberta por notificação), vai para o Resumo', async () => {
    router.canGoBack.mockReturnValueOnce(false);
    await render(<BotaoVoltar />);
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar' }));
    expect(router.replace).toHaveBeenCalledWith('/');
    expect(router.back).not.toHaveBeenCalled();
  });
});
