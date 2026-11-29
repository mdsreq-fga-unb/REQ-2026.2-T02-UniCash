import { fireEvent, render, screen } from '@testing-library/react-native';
import { SituacaoConexaoResumo } from '@/components/resumo/SituacaoConexaoResumo';
import type { EstadoSincronizacao } from '@/features/sincronizacao/contrato';
import { router } from '../helpers/expoRouterMock';

jest.mock('expo-router', () => require('../helpers/expoRouterMock'));

const offline: EstadoSincronizacao = {
  status: 'sem-conexao',
  ultimaSincronizacao: null,
  quantidadePendencias: 0,
  sincronizando: false,
  codigo: 'EX01',
};

it.each([null, { ...offline, status: 'sincronizado' as const }])(
  'omite o aviso quando não há indicação de falta de rede (%j)',
  async (estado) => {
    await render(<SituacaoConexaoResumo estado={estado} />);
    expect(screen.queryByText('Você está offline')).toBeNull();
  },
);

it.each([
  [0, 'Consultar e registrar continuam funcionando.'],
  [1, 'Consultar e registrar continuam funcionando. 1 alteração aguarda sincronização.'],
  [2, 'Consultar e registrar continuam funcionando. 2 alterações aguardam sincronização.'],
])('mostra a mensagem para %i pendências e abre a sincronização', async (quantidadePendencias, mensagem) => {
  await render(<SituacaoConexaoResumo estado={{ ...offline, quantidadePendencias }} />);
  expect(screen.getByText(mensagem)).toBeTruthy();
  await fireEvent.press(screen.getByRole('button'));
  expect(router.push).toHaveBeenCalledWith('/sincronizacao');
});
