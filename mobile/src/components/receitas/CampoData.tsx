import { useState } from 'react';
import { Keyboard, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { formatarBR, hojeISO, parseBR, primeiroDiaDoMes } from '@/features/receitas/dates';
import { mesReferenciaValido } from '@/features/saldoInicial/validacao';
import { cores, raio } from '@/lib/theme';
import { IconePrototipo } from '@/components/IconePrototipo';
import { Campo, type CampoProps } from './Campo';

export type CampoDataProps = Pick<CampoProps, 'rotulo' | 'compacto' | 'erro' | 'abaixo' | 'editable' | 'testID'> & {
  value: string;
  onChangeText: (valor: string) => void;
  mesReferencia?: boolean;
  onLimpar?: () => void;
};

const minimo = new Date(1900, 0, 1);
const maximo = new Date(2200, 11, 31);

export function CampoData({ value, onChangeText, mesReferencia, onLimpar, ...campo }: CampoDataProps) {
  const [rascunho, setRascunho] = useState<Date | null>(null);

  function selecionar(data: Date) {
    const mes = primeiroDiaDoMes(data.getFullYear(), data.getMonth() + 1).slice(0, 7);
    onChangeText(mesReferencia ? mes : formatarBR(`${mes}-${String(data.getDate()).padStart(2, '0')}`));
  }

  function abrir() {
    Keyboard.dismiss();
    const iso = mesReferencia
      ? mesReferenciaValido(value) ? `${value}-01` : null
      : parseBR(value);
    const [ano, mes, dia] = (iso ?? hojeISO()).split('-').map(Number);
    const data = new Date(ano, mes - 1, dia);
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: data,
        mode: 'date',
        display: 'calendar',
        minimumDate: minimo,
        maximumDate: maximo,
        onValueChange: (_, escolhida) => selecionar(escolhida),
        ...(onLimpar && value ? { neutralButton: { label: 'Limpar' }, onNeutralButtonPress: onLimpar } : {}),
      });
    } else {
      setRascunho(data);
    }
  }

  return (
    <>
      <Campo
        {...campo}
        value={value}
        placeholder={mesReferencia ? 'AAAA-MM' : 'DD/MM/AAAA'}
        aoPressionar={abrir}
        acao={<IconePrototipo nome="calendario" tamanho={campo.compacto ? 14 : 16} />}
      />
      {rascunho ? (
        <Modal transparent animationType="fade" onRequestClose={() => setRascunho(null)}>
          <View style={estilos.fundo}>
            <View style={estilos.painel} accessibilityViewIsModal>
              {mesReferencia && <Text style={estilos.dica}>Escolha qualquer dia do mês de referência.</Text>}
              <DateTimePicker
                mode="date"
                display="inline"
                themeVariant="light"
                value={rascunho}
                minimumDate={minimo}
                maximumDate={maximo}
                onValueChange={(_, data) => setRascunho(data)}
              />
              <View style={estilos.acoes}>
                <Pressable accessibilityRole="button" onPress={() => setRascunho(null)} style={estilos.botao}>
                  <Text style={estilos.textoBotao}>Cancelar</Text>
                </Pressable>
                {onLimpar && value ? (
                  <Pressable accessibilityRole="button" onPress={() => {
                    onLimpar();
                    setRascunho(null);
                  }} style={estilos.botao}>
                    <Text style={estilos.textoBotao}>Limpar</Text>
                  </Pressable>
                ) : null}
                <Pressable accessibilityRole="button" onPress={() => {
                  selecionar(rascunho);
                  setRascunho(null);
                }} style={estilos.botao}>
                  <Text style={estilos.textoBotao}>Confirmar</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      ) : null}
    </>
  );
}

const estilos = StyleSheet.create({
  fundo: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.4)', padding: 16 },
  painel: { backgroundColor: cores.branco, borderRadius: raio.campo, padding: 12, alignSelf: 'center', width: '100%', maxWidth: 480 },
  dica: { color: cores.marinho, padding: 8 },
  acoes: { flexDirection: 'row', justifyContent: 'flex-end', flexWrap: 'wrap' },
  botao: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10 },
  textoBotao: { color: cores.primaria, fontWeight: '600' },
});
