import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import ResumoFinanceiro from '@/app/index';
import { salvarContinuidadeSemConta } from '@/features/conta/onboarding';
import { calcularResumo, type ResumoMensal } from '@/features/resumo/service';
import { desfazerValorGuardado } from '@/features/metas/service';
import { sincronizarEmSegundoPlano } from '@/features/receitas/sync';
import { useEstadoSincronizacao } from '@/features/sincronizacao/useEstadoSincronizacao';
import { instalarBanco } from '../helpers/fakeDb';
import { router } from '../helpers/expoRouterMock';

// Ações da proposta de usabilidade no Resumo: aporte rápido com "Desfazer",
// puxar para atualizar e o chip "Offline".
const mockMostrar = jest.fn();
const mostrar = mockMostrar;

jest.mock('expo-router', () => require('../helpers/expoRouterMock'));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('@/features/tutorial/estado');
jest.mock('@/features/resumo/service', () => ({
  ...jest.requireActual('@/features/resumo/service'),
  calcularResumo: jest.fn(),
}));
jest.mock('@/features/metas/service', () => ({
  ...jest.requireActual('@/features/metas/service'),
  desfazerValorGuardado: jest.fn(),
}));
jest.mock('@/features/receitas/sync', () => ({
  ...jest.requireActual('@/features/receitas/sync'),
  sincronizarEmSegundoPlano: jest.fn(),
}));
jest.mock('@/features/sincronizacao/useEstadoSincronizacao', () => ({
  useEstadoSincronizacao: jest.fn(() => ({ estado: null })),
}));
jest.mock('@/components/ui/useAvisoDesfazer', () => ({
  ...jest.requireActual('@/components/ui/useAvisoDesfazer'),
  useConfirmacaoDeRetorno: () => ({ mostrar: mockMostrar, aviso: null, elemento: null }),
}));
jest.mock('@/components/metas/AporteRapido', () => {
  const { Pressable, Text, View } = require('react-native');
  return {
    AporteRapido: ({ onAporte, onErro }: { onAporte: (c: number) => void; onErro: (m: string) => void }) => (
      <View>
        <Pressable onPress={() => onAporte(5000)}><Text>Guardar 50</Text></Pressable>
        <Pressable onPress={() => onErro('Falha ao guardar')}><Text>Simular erro</Text></Pressable>
      </View>
    ),
  };
});

const calcular = calcularResumo as jest.Mock;
const desfazer = desfazerValorGuardado as jest.Mock;
const hoje = new Date();

function resumo(): ResumoMensal {
  return {
    ano: hoje.getFullYear(),
    mes: hoje.getMonth() + 1,
    totalReceitasCentavos: 100000,
    totalDespesasCentavos: 40000,
    saldoCentavos: 60000,
    receitasPorDia: [],
    metas: [{
      id: 'm1', titulo: 'Viagem', tipo: 'investimento', alvoCentavos: 100000, realizadoCentavos: 20000,
      situacaoProgresso: 'em_andamento', situacaoPrazo: 'em_vigor', situacaoVigencia: 'em_vigor',
    }],
    semLancamentos: false,
  } as ResumoMensal;
}

beforeEach(async () => {
  jest.clearAllMocks();
  instalarBanco();
  await salvarContinuidadeSemConta();
  calcular.mockResolvedValue(resumo());
});

describe('Resumo: ações rápidas', () => {
  it('guarda valor na meta e o "Desfazer" devolve o valor', async () => {
    desfazer.mockResolvedValue(undefined);
    await render(<ResumoFinanceiro />);

    await fireEvent.press(await screen.findByText('Guardar 50'));
    expect(mostrar).toHaveBeenCalledWith('R$ 50,00 guardados em “Viagem”.', expect.any(Function));

    await act(async () => { mostrar.mock.calls.at(-1)[1](); });
    expect(desfazer).toHaveBeenCalledWith('m1', 5000);
    await waitFor(() => expect(sincronizarEmSegundoPlano).toHaveBeenCalled());
  });

  it('avisa quando não consegue desfazer o aporte', async () => {
    desfazer.mockRejectedValue(new Error('banco'));
    await render(<ResumoFinanceiro />);

    await fireEvent.press(await screen.findByText('Guardar 50'));
    await act(async () => { mostrar.mock.calls.at(-1)[1](); });

    await waitFor(() =>
      expect(mostrar).toHaveBeenLastCalledWith('Não foi possível desfazer. Edite o valor guardado na meta.'));
  });

  it('mostra o erro do aporte', async () => {
    await render(<ResumoFinanceiro />);
    await fireEvent.press(await screen.findByText('Simular erro'));
    expect(mostrar).toHaveBeenCalledWith('Falha ao guardar');
  });

  it('puxar para atualizar recalcula o resumo', async () => {
    await render(<ResumoFinanceiro />);
    await screen.findByText('Guardar 50');
    const chamadas = calcular.mock.calls.length;

    // O RefreshControl chega como prop da ScrollView no ambiente de teste.
    const comRefresh = (n: any): any =>
      n && typeof n === 'object' ? (n.props?.refreshControl ? n : (n.children ?? []).map(comRefresh).find(Boolean)) : null;
    await act(async () => { comRefresh(screen.toJSON()).props.refreshControl.props.onRefresh(); });
    await waitFor(() => expect(calcular.mock.calls.length).toBeGreaterThan(chamadas));
  });

  it('o chip "Offline" abre a sincronização', async () => {
    (useEstadoSincronizacao as jest.Mock).mockReturnValue({ estado: { status: 'sem-conexao' } });
    await render(<ResumoFinanceiro />);

    await fireEvent.press(await screen.findByLabelText('Offline. Abrir sincronização'));
    expect(router.push).toHaveBeenCalledWith('/sincronizacao');
  });
});
