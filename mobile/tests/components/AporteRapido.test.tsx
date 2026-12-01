import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { AporteRapido } from '@/components/metas/AporteRapido';
import { adicionarValorGuardado } from '@/features/metas/service';
import { EntradaMetaInvalida } from '@/features/metas/validation';

jest.mock('@/features/metas/service', () => ({ adicionarValorGuardado: jest.fn(async () => {}) }));
jest.mock('@/features/receitas/sync', () => ({ sincronizarEmSegundoPlano: jest.fn() }));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

const adicionar = jest.mocked(adicionarValorGuardado);

async function montar() {
  const onAporte = jest.fn();
  const onErro = jest.fn();
  await render(<AporteRapido metaId="m1" objetivo="Viagem" onAporte={onAporte} onErro={onErro} />);
  return { onAporte, onErro };
}

beforeEach(() => jest.clearAllMocks());

describe('Aporte rápido na meta', () => {
  it('um toque em +100 guarda R$ 100,00 na meta', async () => {
    const { onAporte } = await montar();
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar R$ 100,00 em Viagem' }));
    await waitFor(() => expect(onAporte).toHaveBeenCalledWith(10000));
    expect(adicionar).toHaveBeenCalledWith('m1', 10000);
  });

  it('"Outro valor" guarda o valor digitado, com atalhos', async () => {
    const { onAporte } = await montar();
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar outro valor em Viagem' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Somar 50 reais' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Somar 10 reais' }));
    await fireEvent.press(screen.getByTestId('guardar-outro-valor'));
    await waitFor(() => expect(onAporte).toHaveBeenCalledWith(6000));
  });

  it('valor zero em "Outro valor" não chama o serviço', async () => {
    await montar();
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar outro valor em Viagem' }));
    await fireEvent.press(screen.getByTestId('guardar-outro-valor'));
    expect(await screen.findByText('Informe um valor maior que zero.')).toBeTruthy();
    expect(adicionar).not.toHaveBeenCalled();
  });

  it('erro de validação do serviço chega a quem usa', async () => {
    adicionar.mockRejectedValueOnce(new EntradaMetaInvalida('Limite atingido.'));
    const { onErro, onAporte } = await montar();
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar R$ 50,00 em Viagem' }));
    await waitFor(() => expect(onErro).toHaveBeenCalledWith('Limite atingido.'));
    expect(onAporte).not.toHaveBeenCalled();
  });
});
