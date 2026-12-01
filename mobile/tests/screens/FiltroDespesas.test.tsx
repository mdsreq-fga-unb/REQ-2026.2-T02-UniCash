
import { fireEvent, render, screen } from '@testing-library/react-native';
import { FiltroDespesas } from '@/components/despesas/FiltroDespesas';
import { MSG_DESPESA } from '@/features/despesas/validation';
import type { FiltroDespesa } from '@/features/despesas/types';
import { escolherData, dataDoCampo } from '../helpers/calendarioNativo';

const mesFiltro: FiltroDespesa = {
  modo: 'mes',
  ano: 2026,
  mes: 10,
};

async function montar(filtro: FiltroDespesa = mesFiltro) {
  const onChange = jest.fn();
  await render(<FiltroDespesas filtro={filtro} onChange={onChange} />);
  return { onChange };
}

const abrir = async () => {
  await fireEvent.press(screen.getByLabelText('Filtrar despesas'));
};


const aplicar = async () => {
  await fireEvent.press(screen.getByText('Aplicar filtros'));
};

describe('Filtro de despesas', () => {
  it('volta do filtro sem aplicar as alterações', async () => {
    const onChange = jest.fn();
    await render(<FiltroDespesas filtro={{ modo: 'mes', ano: 2026, mes: 11 }} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Filtrar despesas' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar' }));

    expect(screen.queryByRole('header', { name: 'Filtrar despesas' })).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('mostra o mês aplicado no chip', async () => {
    await montar();
    expect(screen.getByText('Outubro/2026')).toBeTruthy();
  });

  it('mostra data única no chip', async () => {
    await montar({ modo: 'data', data: '2026-10-16' });
    expect(screen.getByText('16/10/2026')).toBeTruthy();
  });

  it('mostra período personalizado no chip', async () => {
    await montar({
      modo: 'periodo',
      de: '2026-10-01',
      ate: '2026-10-16',
    });
    expect(screen.getByText('01/10/2026 – 16/10/2026')).toBeTruthy();
  });

  it('navega para o mês seguinte', async () => {
    const { onChange } = await montar();

    await abrir();
    await fireEvent.press(screen.getByLabelText('Próximo mês'));
    await aplicar();

    expect(onChange).toHaveBeenCalledWith({
      modo: 'mes',
      ano: 2026,
      mes: 11,
    });
  });

  it('navega para o mês anterior atravessando o ano', async () => {
    const { onChange } = await montar({
      modo: 'mes',
      ano: 2026,
      mes: 1,
    });

    await abrir();
    await fireEvent.press(screen.getByLabelText('Mês anterior'));
    await aplicar();

    expect(onChange).toHaveBeenCalledWith({
      modo: 'mes',
      ano: 2025,
      mes: 12,
    });
  });

  it('aplica filtro de data única', async () => {
    const { onChange } = await montar();

    await abrir();
    await fireEvent.press(screen.getByText('Dia'));
    await escolherData('Data', '16102026');
    await aplicar();

    expect(onChange).toHaveBeenCalledWith({
      modo: 'data',
      data: '2026-10-16',
    });
  });

  it('não aplica o filtro sem uma data', async () => {
    const { onChange } = await montar();

    await abrir();
    await fireEvent.press(screen.getByText('Dia'));
    await aplicar();

    expect(screen.getByText(MSG_DESPESA.dataInvalida)).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('aplica período personalizado válido', async () => {
    const { onChange } = await montar();

    await abrir();
    await fireEvent.press(screen.getByText('Personalizado'));
    await escolherData('De', '10102026');
    await escolherData('Até', '20102026');
    await aplicar();

    expect(onChange).toHaveBeenCalledWith({
      modo: 'periodo',
      de: '2026-10-10',
      ate: '2026-10-20',
    });
  });

  it('aceita período com datas iguais', async () => {
    const { onChange } = await montar();

    await abrir();
    await fireEvent.press(screen.getByText('Personalizado'));
    await escolherData('De', '10102026');
    await escolherData('Até', '10102026');
    await aplicar();

    expect(onChange).toHaveBeenCalledWith({
      modo: 'periodo',
      de: '2026-10-10',
      ate: '2026-10-10',
    });
  });

  it('rejeita período com data inicial posterior à final', async () => {
    const { onChange } = await montar();

    await abrir();
    await fireEvent.press(screen.getByText('Personalizado'));
    await escolherData('De', '20102026');
    await escolherData('Até', '10102026');
    await aplicar();

    expect(screen.getByText(MSG_DESPESA.periodoInvalido)).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();
    expect(dataDoCampo('De')).toBe('20/10/2026');
    expect(dataDoCampo('Até')).toBe('10/10/2026');
  });

  it('permite corrigir período inválido e aplicar', async () => {
    const { onChange } = await montar();

    await abrir();
    await fireEvent.press(screen.getByText('Personalizado'));
    await escolherData('De', '20102026');
    await escolherData('Até', '10102026');
    await aplicar();

    await escolherData('Até', '25102026');
    await aplicar();

    expect(onChange).toHaveBeenCalledWith({
      modo: 'periodo',
      de: '2026-10-20',
      ate: '2026-10-25',
    });
  });

  it('limpa o filtro e volta ao mês atual', async () => {
    const { onChange } = await montar({
      modo: 'data',
      data: '2020-01-01',
    });

    await abrir();
    await fireEvent.press(screen.getByText('Limpar'));

    const hoje = new Date();

    expect(onChange).toHaveBeenCalledWith({
      modo: 'mes',
      ano: hoje.getFullYear(),
      mes: hoje.getMonth() + 1,
    });
  });

  describe('Todo o período', () => {
    it('o chip mostra "Todo o período"', async () => {
      await montar({ modo: 'tudo' });
      expect(screen.getByText('Todo o período')).toBeTruthy();
    });

    it('aplicar "Tudo" consulta todas as despesas, de qualquer data', async () => {
      const { onChange } = await montar();
      await abrir();
      await fireEvent.press(screen.getByRole('button', { name: 'Tudo' }));
      expect(screen.getByText('Mostra os registros de qualquer data.')).toBeTruthy();
      await aplicar();
      expect(onChange).toHaveBeenCalledWith({ modo: 'tudo' });
    });

    it('reabrir com "Todo o período" aplicado mantém a opção selecionada', async () => {
      await montar({ modo: 'tudo' });
      await abrir();
      expect(screen.getByRole('button', { name: 'Tudo' }).props.accessibilityState).toMatchObject({ selected: true });
    });
  });
});
