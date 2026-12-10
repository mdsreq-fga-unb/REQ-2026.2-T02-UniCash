import { fireEvent, render, screen } from '@testing-library/react-native';
import Home from '@/app/index';
import Perfil from '@/app/perfil';
import { MSG_NOTIFICACOES } from '@/features/notificacoes/mensagens';
import { MenuInferior } from '@/components/navegacao/MenuInferior';
import { definirSessao } from '@/features/conta/sessao';
import { resetarContinuidadeSemConta, salvarContinuidadeSemConta } from '@/features/conta/onboarding';
import { calcularResumo } from '@/features/resumo/service';
import { router } from '../helpers/expoRouterMock';

// A tela inicial é o resumo financeiro (UC03); os atalhos ficam disponíveis em qualquer estado dele.
jest.mock('expo-router', () => require('../helpers/expoRouterMock'));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('@/features/evolucao/service', () => {
  const real = jest.requireActual('@/features/evolucao/service');
  // Evolução sem valores, mas com lançamentos: o gráfico aparece e não interfere no resumo.
  return {
    ...real,
    calcularEvolucao: jest.fn(async (fimAno: number, fimMes: number) => ({
      fimAno,
      fimMes,
      meses: real.mesesDaJanela({ ano: fimAno, mes: fimMes }).map((m: { ano: number; mes: number }) => ({
        ...m,
        receitasCentavos: 0,
        despesasCentavos: 0,
      })),
      semLancamentos: false,
    })),
  };
});
jest.mock('@/features/resumo/service', () => ({
  ...jest.requireActual('@/features/resumo/service'),
  calcularResumo: jest.fn(),
}));



describe('Home (navegação da UC06)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    definirSessao({ status: 'sem-sessao' });
    resetarContinuidadeSemConta();
    // Cálculo que nunca termina: os atalhos não podem depender do resumo carregado.
    (calcularResumo as jest.Mock).mockReturnValue(new Promise(() => {}));
  });

  it('abre o cadastro na primeira inicialização sem sessão', async () => {
    await render(<Home />);
    expect(await screen.findByText('redirect:/conta/cadastro')).toBeTruthy();
  });

  it('abre a tela de Conquistas pelo atalho do Resumo', async () => {
    await salvarContinuidadeSemConta();
    await render(<Home />);
    await fireEvent.press(await screen.findByRole('button', { name: 'Conquistas' }));
    expect(router.push).toHaveBeenCalledWith('/conquistas');
  });

  it('oferece acesso a Categorias e navega para /categorias', async () => {
    await salvarContinuidadeSemConta();
    await render(<Home />);

    expect(await screen.findByRole('button', { name: 'Categorias' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Categorias' }));
    expect(router.push).toHaveBeenCalledWith('/categorias');
  });

  it('oferece acesso a Metas e navega para /metas', async () => {
    await salvarContinuidadeSemConta();
    await render(<MenuInferior />);

    expect(await screen.findByRole('tab', { name: 'Metas' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('tab', { name: 'Metas' }));
    expect(router.push).toHaveBeenCalledWith('/metas');
  });

  it('oferece acesso ao Perfil e navega para /perfil (UC14)', async () => {
    await salvarContinuidadeSemConta();
    await render(<MenuInferior />);

    expect(await screen.findByRole('tab', { name: 'Perfil' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('tab', { name: 'Perfil' }));
    expect(router.push).toHaveBeenCalledWith('/perfil');
  });

  it('reúne as preferências de alertas na seção Notificações do Perfil, sem tela própria (D25)', async () => {
    await salvarContinuidadeSemConta();
    await render(<Perfil />);

    expect(await screen.findByText(MSG_NOTIFICACOES.titulo)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Preferências de alertas' })).toBeNull();
  });

  it('mantém o acesso a Receitas', async () => {
    await salvarContinuidadeSemConta();
    await render(<Home />);

    expect(await screen.findByRole('button', { name: 'Nova receita' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Nova receita' }));
    expect(router.push).toHaveBeenCalledWith('/receitas/nova');
  });
});
