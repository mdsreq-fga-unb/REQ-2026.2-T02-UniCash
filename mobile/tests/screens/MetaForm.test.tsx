import { fireEvent, render, screen } from '@testing-library/react-native';
import { MetaForm } from '@/components/metas/MetaForm';
import type { MetaInput } from '@/features/metas/types';
import { MSG_META } from '@/features/metas/validation';
import { escolherData, dataDoCampo } from '../helpers/calendarioNativo';

async function montar(props: Partial<React.ComponentProps<typeof MetaForm>> = {}) {
  const onSalvar = jest.fn();
  const onCancelar = jest.fn();
  const base = {
    titulo: 'Nova meta',
    textoSalvar: 'Salvar meta',
    salvando: false,
    onSalvar,
    onCancelar,
  };
  await render(<MetaForm {...base} {...props} />);
  return { onSalvar, onCancelar };
}

const digitar = async (rotulo: string, texto: string) =>
  await fireEvent.changeText(screen.getByLabelText(rotulo), texto);
const apertar = async (texto: string) => await fireEvent.press(screen.getByText(texto));
const salvar = async () => await fireEvent.press(screen.getByLabelText('Salvar meta'));

describe('Formulário de meta (UC12)', () => {
  it('mostra campos, tipos e ações, sem categoria', async () => {
    await montar();
    expect(screen.getByLabelText('Objetivo')).toBeTruthy();
    expect(screen.getByText('Gasto')).toBeTruthy();
    expect(screen.getByText('Investimento')).toBeTruthy();
    expect(screen.getByLabelText('Valor alvo')).toBeTruthy();
    expect(screen.getByText(MSG_META.abrangenciaGasto)).toBeTruthy();
    expect(screen.queryByText('Categoria')).toBeNull();
    expect(screen.getByLabelText('Prazo')).toBeTruthy();
    expect(screen.getByText('Cancelar')).toBeTruthy();
    expect(screen.getByText('Salvo primeiro no dispositivo: funciona sem internet.')).toBeTruthy();
  });

  it('bloqueia envio vazio com as mensagens da UC12', async () => {
    const { onSalvar } = await montar();
    await salvar();
    expect(screen.getByText(MSG_META.objetivoVazio)).toBeTruthy();
    expect(screen.getByText(MSG_META.valorVazio)).toBeTruthy();
    expect(screen.getByText(MSG_META.prazoVazio)).toBeTruthy();
    expect(onSalvar).not.toHaveBeenCalled();
  });

  it('salva gasto válido convertendo centavos e prazo', async () => {
    const { onSalvar } = await montar();
    await digitar('Objetivo', '  Viagem  ');
    await digitar('Valor alvo', '1.234,56');
    await escolherData('Prazo', '31/12/2027');
    await salvar();

    expect(onSalvar).toHaveBeenCalledWith({
      objetivo: 'Viagem',
      tipo: 'gasto',
      valorAlvoCentavos: 123_456,
      prazo: '2027-12-31',
      valorAcumuladoCentavos: null,
    });
  });

  it('salva investimento com total guardado não informado ao digitar zero', async () => {
    const { onSalvar } = await montar();
    await digitar('Objetivo', 'Reserva');
    await apertar('Investimento');
    await digitar('Valor alvo', '500,00');
    await digitar('Total já guardado (opcional)', '0,00');
    await escolherData('Prazo', '01/06/2028');
    await salvar();

    expect(onSalvar).toHaveBeenCalledWith({
      objetivo: 'Reserva',
      tipo: 'investimento',
      valorAlvoCentavos: 50_000,
      prazo: '2028-06-01',
      valorAcumuladoCentavos: null,
    });
  });

  it('investimento sem valor acumulado envia nulo, não zero', async () => {
    const { onSalvar } = await montar();
    await digitar('Objetivo', 'Reserva');
    await apertar('Investimento');
    expect(screen.queryByText(MSG_META.abrangenciaGasto)).toBeNull();
    await digitar('Valor alvo', '500,00');
    await escolherData('Prazo', '01/06/2028');
    await salvar();

    expect(onSalvar).toHaveBeenCalledWith(
      expect.objectContaining({ valorAcumuladoCentavos: null }),
    );
  });

  it('rejeita valor acumulado negativo', async () => {
    const { onSalvar } = await montar();
    await digitar('Objetivo', 'Reserva');
    await apertar('Investimento');
    await digitar('Valor alvo', '500,00');
    await digitar('Total já guardado (opcional)', '-10,00');
    await escolherData('Prazo', '01/06/2028');
    await salvar();

    expect(screen.getByText(MSG_META.valorAcumuladoInvalido)).toBeTruthy();
    expect(onSalvar).not.toHaveBeenCalled();
  });

  it('rejeita objetivo acima de 80 caracteres', async () => {
    const { onSalvar } = await montar();
    await digitar('Objetivo', 'a'.repeat(81));
    await digitar('Valor alvo', '100,00');
    await escolherData('Prazo', '31/12/2027');
    await salvar();
    expect(screen.getByText(MSG_META.objetivoLongo)).toBeTruthy();
    expect(onSalvar).not.toHaveBeenCalled();
  });

  it.each([
    ['0', MSG_META.valorInvalido],
    ['1.000.000.000,00', MSG_META.valorLimite],
  ])('rejeita valor %s', async (valor, mensagem) => {
    const { onSalvar } = await montar();
    await digitar('Objetivo', 'Viagem');
    await digitar('Valor alvo', valor);
    await escolherData('Prazo', '31/12/2027');
    await salvar();
    expect(screen.getByText(mensagem)).toBeTruthy();
    expect(onSalvar).not.toHaveBeenCalled();
  });

  it('rejeita o envio quando nenhum prazo foi escolhido', async () => {
    const { onSalvar } = await montar();
    await digitar('Objetivo', 'Viagem');
    await digitar('Valor alvo', '100,00');
    await salvar();
    expect(screen.getByText(MSG_META.prazoVazio)).toBeTruthy();
    expect(dataDoCampo('Prazo')).toBe('DD/MM/AAAA');
    expect(onSalvar).not.toHaveBeenCalled();
  });

  it('carrega dados iniciais para edição e mantém o tipo inerte', async () => {
    const inicial: MetaInput = {
      objetivo: 'Reserva',
      tipo: 'investimento',
      valorAlvoCentavos: 150_000,
      prazo: '2028-01-31',
      valorAcumuladoCentavos: 0,
    };
    const { onSalvar } = await montar({ inicial, titulo: 'Editar meta', tipoImutavel: true });
    expect(screen.getByLabelText('Objetivo').props.value).toBe('Reserva');
    expect(screen.getByLabelText('Valor alvo').props.value).toBe('1500,00');
    expect(screen.getByLabelText('Total já guardado (opcional)').props.value).toBe('0,00');
    expect(dataDoCampo('Prazo')).toBe('31/01/2028');
    expect(screen.getByText('O tipo não pode ser alterado após a criação.')).toBeTruthy();
    await salvar();
    expect(onSalvar).toHaveBeenCalledWith({ ...inicial, valorAcumuladoCentavos: null });
  });

  it('exibe erro geral e permite cancelar', async () => {
    const { onCancelar } = await montar({ erroGeral: MSG_META.falhaSalvar });
    expect(screen.getByText(MSG_META.falhaSalvar)).toBeTruthy();
    await apertar('Cancelar');
    expect(onCancelar).toHaveBeenCalled();
  });
});
