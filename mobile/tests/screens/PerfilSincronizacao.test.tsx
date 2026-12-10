import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import Perfil from '@/app/perfil';
import TelaSincronizacao from '@/app/sincronizacao';
import { definirSessao } from '@/features/conta/sessao';
import { alterarSincronizacaoAutomatica, syncService } from '@/features/sincronizacao/service';

jest.mock('expo-router', () => require('../helpers/expoRouterMock'));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('@/components/perfil/SecaoNotificacoes', () => ({ SecaoNotificacoes: () => null }));
jest.mock('@/components/tutorial/EntradaTutorial', () => ({ EntradaTutorial: () => null }));
jest.mock('@/features/sincronizacao/service', () => ({
  alterarSincronizacaoAutomatica: jest.fn(),
  syncService: { consultar: jest.fn(), sincronizarAgora: jest.fn(), assinar: jest.fn() },
}));

const rotulo = 'Sincronização automática';
const consultar = jest.mocked(syncService.consultar);
const alterar = jest.mocked(alterarSincronizacaoAutomatica);
const ouvintes = new Set<() => void>();

beforeEach(() => {
  jest.resetAllMocks();
  ouvintes.clear();
  definirSessao({ status: 'ativa', uid: 'conta-perfil', email: 'teste@example.com' });
  let automatica = true;
  consultar.mockImplementation(async () => ({
    estado: {
      status: 'pendente',
      codigo: null,
      quantidadePendencias: 0,
      ultimaSincronizacao: null,
      sincronizando: false,
      sincronizacaoAutomatica: automatica,
    },
    pendencias: [],
  }));
  jest.mocked(syncService.assinar).mockImplementation((ouvinte) => {
    ouvintes.add(ouvinte);
    return () => { ouvintes.delete(ouvinte); };
  });
  alterar.mockImplementation(async (_, ligada) => {
    automatica = ligada;
    ouvintes.forEach((ouvinte) => ouvinte());
  });
});

afterEach(() => {
  definirSessao({ status: 'sem-sessao' });
});

it('altera no Perfil a mesma preferência exibida nos detalhes da sincronização', async () => {
  const perfil = await render(<Perfil />);
  const interruptor = await screen.findByRole('switch', { name: rotulo, checked: true });

  await fireEvent(interruptor, 'valueChange', false);
  expect(alterar).toHaveBeenCalledWith('conta-perfil', false);
  expect(await screen.findByRole('switch', { name: rotulo, checked: false })).toBeTruthy();

  await perfil.unmount();
  await render(<TelaSincronizacao />);
  const interruptorDetalhes = await screen.findByRole('switch', { name: rotulo, checked: false });
  await fireEvent(interruptorDetalhes, 'valueChange', true);
  expect(alterar).toHaveBeenLastCalledWith('conta-perfil', true);
  expect(await screen.findByRole('switch', { name: rotulo, checked: true })).toBeTruthy();
});

it('conserva a preferência e avisa se a gravação no Perfil falhar', async () => {
  alterar.mockRejectedValueOnce(new Error('gravação indisponível'));
  await render(<Perfil />);

  await fireEvent(await screen.findByRole('switch', { name: rotulo, checked: true }), 'valueChange', false);

  expect(await screen.findByText('Não foi possível salvar a preferência. Tente novamente.')).toBeTruthy();
  expect(screen.getByRole('switch', { name: rotulo, checked: true })).toBeTruthy();
});

it('sem conta, convida a criar conta ou entrar e não mostra a sincronização', async () => {
  definirSessao({ status: 'sem-sessao' });
  await render(<Perfil />);

  expect(await screen.findByRole('button', { name: 'Criar conta' })).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Já tenho conta' }));
  expect(router.push).toHaveBeenCalledWith('/conta/entrar');
  expect(screen.queryByText('Sincronização')).toBeNull();
  expect(screen.queryByRole('switch', { name: rotulo })).toBeNull();
});
