import { act, fireEvent, screen } from '@testing-library/react-native';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';

export async function abrirCalendario(rotulo: string) {
  const plataforma = Platform.OS;
  try {
    (Platform as { OS: string }).OS = 'android';
    await fireEvent.press(screen.getByRole('button', { name: rotulo }));
  } finally {
    (Platform as { OS: string }).OS = plataforma;
  }
  const chamada = jest.mocked(DateTimePickerAndroid.open).mock.lastCall;
  if (!chamada) throw new Error('O calendário nativo não abriu.');
  return chamada[0];
}

export async function escolherData(rotulo: string, texto: string) {
  const menu = await abrirCalendario(rotulo);
  const [ano, mes, dia] = /^\d{4}-\d{2}$/.test(texto)
    ? [...texto.split('-').map(Number), 1]
    : [Number(texto.replace(/\D/g, '').slice(4)), Number(texto.replace(/\D/g, '').slice(2, 4)), Number(texto.slice(0, 2))];
  const data = new Date(ano, mes - 1, dia);
  await act(() => menu.onValueChange?.({ nativeEvent: { timestamp: data.getTime(), utcOffset: -data.getTimezoneOffset() } }, data));
}

export function dataDoCampo(rotulo: string) {
  return screen.getByRole('button', { name: rotulo }).props.accessibilityValue.text;
}
