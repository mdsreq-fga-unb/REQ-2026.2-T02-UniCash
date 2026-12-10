import { reiniciar } from '../helpers/mocksConta';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import BoasVindas from '@/app/conta/boas-vindas';
import { continuarSemContaNestaSessao, resetarContinuidadeSemConta } from '@/features/conta/onboarding';

beforeEach(() => {
  reiniciar();
  resetarContinuidadeSemConta();
});

describe('Boas-vindas (primeiro acesso, UC10)', () => {
  it('"Criar conta" é a ação principal e abre o cadastro', async () => {
    await render(<BoasVindas />);
    await fireEvent.press(screen.getByTestId('ir-criar-conta'));
    expect(router.push).toHaveBeenCalledWith('/conta/cadastro');
  });

  it('"Já tenho conta" abre a entrada', async () => {
    await render(<BoasVindas />);
    await fireEvent.press(screen.getByRole('button', { name: 'Já tenho conta' }));
    expect(router.push).toHaveBeenCalledWith('/conta/entrar');
  });

  it('FA05 (RN06): "Usar sem conta por enquanto" segue para o resumo sem criar conta', async () => {
    await render(<BoasVindas />);
    expect(screen.getByText('Seus dados ficam só neste aparelho. Você pode criar uma conta depois, em Perfil.')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('continuar-sem-conta'));
    expect(router.replace).toHaveBeenCalledWith('/');
    expect(continuarSemContaNestaSessao()).toBe(true);
  });
});
