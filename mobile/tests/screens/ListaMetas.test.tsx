import { fireEvent, render, screen } from '@testing-library/react-native';
import ListaMetas from '@/app/metas/index';
import * as hookModulo from '@/features/metas/useMetas';
import type { useMetas } from '@/features/metas/useMetas';
import { META_CRIADA, setFeedback } from '@/features/metas/feedback';
import { MSG_META } from '@/features/metas/validation';
import { router } from '../helpers/expoRouterMock';

jest.mock('expo-router', () => require('../helpers/expoRouterMock'));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('@/features/metas/useMetas');

const usarMetas = jest.spyOn(hookModulo, 'useMetas');

const meta = (extra: Record<string, unknown> = {}) => ({
  id: 'm1',
  objetivo: 'Viagem',
  tipo: 'investimento',
  valor_alvo_centavos: 100_000,
  prazo: '2027-12-31',
  inicio: '2026-01-01',
  categoria_id: null,
  valor_acumulado_centavos: null,
  valor_acumulado_atualizado_em: null,
  sync_status: 'pendente',
  excluido_em: null,
  criado_em: '2026-01-01T00:00:00Z',
  atualizado_em: '2026-01-01T00:00:00Z',
  revisao: 1,
  campos_revisao: '{}',
  base_sincronizacao: null,
  ...extra,
});

const retorno = (extra: Partial<ReturnType<typeof useMetas>> = {}): ReturnType<typeof useMetas> => ({
  itens: [],
  progressos: {},
  carregando: false,
  erroLeitura: false,
  recarregar: jest.fn().mockResolvedValue(undefined),
  ...extra,
});

describe('Lista de metas (UC12)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    usarMetas.mockReturnValue(retorno());
  });

  it('mostra estado vazio com ação de criar', async () => {
    await render(<ListaMetas />);
    expect(await screen.findByText('Nenhuma meta ainda')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Criar primeira meta' })).toBeTruthy();
    // Sem metas, há uma única ação de criar (sem botão "Nova meta" duplicado).
    expect(screen.queryByLabelText('Nova meta')).toBeNull();
  });

  it('lista objetivo, tipo, alvo, prazo e estado de sincronização', async () => {
    usarMetas.mockReturnValue(
      retorno({
        itens: [
          meta(),
          meta({
            id: 'm2',
            objetivo: 'Reserva',
            tipo: 'gasto',
            valor_alvo_centavos: 50_000,
            prazo: '2028-06-30',
            sync_status: 'sincronizado',
          }),
        ] as never,
      }),
    );
    await render(<ListaMetas />);

    expect(await screen.findByText('Viagem')).toBeTruthy();
    expect(screen.getByText('Investimento')).toBeTruthy();
    expect(screen.getByText('Valor-alvo: R$ 1.000,00')).toBeTruthy();
    expect(screen.getByText(/31\/12\/2027/)).toBeTruthy();
    expect(screen.getByText('Pendente de sincronização')).toBeTruthy();

    expect(screen.getByText('Reserva')).toBeTruthy();
    expect(screen.getByText('Gasto')).toBeTruthy();
    expect(screen.getByText('Valor-alvo: R$ 500,00')).toBeTruthy();
    expect(screen.getByText(/30\/06\/2028/)).toBeTruthy();
    expect(screen.getByText('Sincronizado')).toBeTruthy();
  });

  it('mostra progresso real e situação separada do prazo', async () => {
    usarMetas.mockReturnValue(
      retorno({
        itens: [meta({ tipo: 'gasto', categoria_id: 'c1' })] as never,
        progressos: {
          m1: {
            metaId: 'm1',
            tipo: 'gasto',
            valorAlvoCentavos: 100_000,
            valorRealizadoCentavos: 85_000,
            valorRestanteCentavos: 15_000,
            percentual: 85.0,
            prazo: '2027-12-31',
            situacaoProgresso: 'proximo_do_limite',
            situacaoPrazo: 'em_vigor',
            situacaoVigencia: 'em_vigor',
            progressoIndisponivel: false,
            periodo: { ano: 2026, mes: 11, inicio: '2026-11-01', fim: '2026-11-30' },
          },
        },
      }),
    );
    await render(<ListaMetas />);
    expect(await screen.findByText('Consumo: R$ 850,00 de R$ 1.000,00')).toBeTruthy();
    expect(screen.getByText('85,0%')).toBeTruthy();
    expect(screen.getByText(/Próximo do limite · Em vigor · Prazo em vigor/)).toBeTruthy();
  });

  it('meta futura é identificada e não mostra 0,0% como execução', async () => {
    usarMetas.mockReturnValue(
      retorno({
        itens: [meta({ tipo: 'gasto', categoria_id: 'c1', inicio: '2027-01-10' })] as never,
        progressos: {
          m1: {
            metaId: 'm1',
            tipo: 'gasto',
            valorAlvoCentavos: 100_000,
            valorRealizadoCentavos: null,
            valorRestanteCentavos: null,
            percentual: null,
            prazo: '2027-12-31',
            situacaoProgresso: 'indisponivel',
            situacaoPrazo: 'em_vigor',
            situacaoVigencia: 'futura',
            progressoIndisponivel: true,
            periodo: null,
          },
        },
      }),
    );
    await render(<ListaMetas />);
    expect(await screen.findByText(/Meta ainda não iniciada/)).toBeTruthy();
    expect(screen.queryByText(/0,0%/)).toBeNull();
  });

  it('navega para detalhe e para o cadastro', async () => {
    usarMetas.mockReturnValue(retorno({ itens: [meta()] as never }));
    await render(<ListaMetas />);

    await fireEvent.press(await screen.findByLabelText('Meta Viagem'));
    expect(router.push).toHaveBeenCalledWith({ pathname: '/metas/[id]', params: { id: 'm1' } });

    await fireEvent.press(screen.getByLabelText('Nova meta'));
    expect(router.push).toHaveBeenCalledWith('/metas/nova');
  });

  it('exibe falha de leitura com tentar novamente', async () => {
    const recarregar = jest.fn().mockResolvedValue(undefined);
    usarMetas.mockReturnValue(retorno({ erroLeitura: true, recarregar }));
    await render(<ListaMetas />);

    expect(await screen.findByText(MSG_META.falhaLeitura)).toBeTruthy();
    await fireEvent.press(screen.getByText('Tentar novamente'));
    expect(recarregar).toHaveBeenCalled();
  });

  it('consome o feedback ao voltar de outra tela', async () => {
    setFeedback(META_CRIADA);
    await render(<ListaMetas />);
    // Sucesso vira aviso no rodapé (com "Desfazer" quando houver).
    expect(await screen.findByText('Meta criada no dispositivo.')).toBeTruthy();
  });

  it('não mostra o vazio durante o carregamento', async () => {
    usarMetas.mockReturnValue(retorno({ carregando: true }));
    await render(<ListaMetas />);
    expect(screen.queryByText('Nenhuma meta')).toBeNull();
  });
});
