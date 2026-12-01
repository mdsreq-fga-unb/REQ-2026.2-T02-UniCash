import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { editarValorMonetario, TEXTO_VALOR_ZERO } from '@/features/receitas/money';
import { cores } from '@/lib/theme';
import { Campo, type CampoProps } from './Campo';

type Selecao = { start: number; end: number };

type Props = Pick<CampoProps, 'rotulo' | 'compacto' | 'erro' | 'abaixo' | 'editable' | 'prefixo'> & {
  value: string;
  onChangeText: (valor: string) => void;
  permiteNegativo?: boolean;
  opcional?: boolean;
};

export function CampoDinheiro({ value, onChangeText, permiteNegativo, opcional, ...campo }: Props) {
  const exibido = value || TEXTO_VALOR_ZERO;
  const selecao = useRef<Selecao | null>(null);
  const [cursor, setCursor] = useState<Selecao>();

  return (
    <Campo
      {...campo}
      value={exibido}
      keyboardType="decimal-pad"
      selection={cursor}
      onTouchStart={() => setCursor(undefined)}
      onBlur={() => {
        selecao.current = null;
        setCursor(undefined);
      }}
      onSelectionChange={({ nativeEvent }) => {
        selecao.current = nativeEvent.selection;
        if (cursor?.start === nativeEvent.selection.start && cursor.end === nativeEvent.selection.end) {
          setCursor(undefined);
        }
      }}
      onChangeText={(texto) => {
        const editado = editarValorMonetario(exibido, texto, selecao.current);
        const novaSelecao = { start: editado.cursor, end: editado.cursor };
        selecao.current = novaSelecao;
        setCursor(novaSelecao);
        onChangeText(opcional && editado.texto === TEXTO_VALOR_ZERO ? '' : editado.texto);
      }}
      acao={permiteNegativo ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={exibido.startsWith('-') ? 'Tornar saldo positivo' : 'Tornar saldo negativo'}
          disabled={campo.editable === false}
          style={estilos.sinal}
          onPress={() => {
            setCursor(undefined);
            onChangeText(exibido.startsWith('-') ? exibido.slice(1) : `-${exibido}`);
          }}
        >
          <Text style={estilos.textoSinal}>±</Text>
        </Pressable>
      ) : undefined}
    />
  );
}

const estilos = StyleSheet.create({
  sinal: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'center' },
  textoSinal: { color: cores.textoSecundario, fontSize: 18 },
});
