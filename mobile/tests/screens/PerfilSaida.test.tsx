import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import Perfil from '@/app/perfil';
import { definirSessao } from '@/features/conta/sessao';

jest.mock('expo-router', () => require('../helpers/expoRouterMock'));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('@/components/perfil/SecaoNotificacoes', () => ({ SecaoNotificacoes: () => null }));
jest.mock('@/components/tutorial/EntradaTutorial', () => ({ EntradaTutorial: () => null }));
jest.mock('@/features/sincronizacao/useEstadoSincronizacao', () => ({
  useEstadoSincronizacao: () => ({ estado: null, falhou: false, recarregar: jest.fn() }),
}));
jest.mock('@/features/sincronizacao/service', () => ({
  alterarSincronizacaoAutomatica: jest.fn(),
  syncService: { sincronizarAgora: jest.fn() },
}));

afterEach(() => {
  definirSessao({ status: 'sem-sessao' });
  jest.clearAllMocks();
});

it.each(['Sair da conta', 'Sair'])('abre a confirmação pelo botão %s', async (nome) => {
  definirSessao({ status: 'ativa', uid: 'conta-perfil', email: 'teste@example.com' });
  await render(<Perfil />);
  await fireEvent.press(await screen.findByRole('button', { name: nome }));

  expect(router.push).toHaveBeenCalledWith({ pathname: '/conta', params: { sair: '1' } });
});

it('oculta as ações de sair no Perfil sem conta', async () => {
  definirSessao({ status: 'sem-sessao' });
  await render(<Perfil />);

  expect(screen.queryByRole('button', { name: 'Sair da conta' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Sair' })).toBeNull();
});
