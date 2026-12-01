import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  centavosParaTexto, editarValorMonetario, mascararValor, parseValor, TEXTO_VALOR_ZERO, VALOR_MAXIMO_CENTAVOS,
} from '@/features/receitas/money';
import { tatil } from '@/lib/tatil';
import { cores, raio } from '@/lib/theme';
import { Campo, type CampoProps } from './Campo';

type Selecao = { start: number; end: number };

type Props = Pick<CampoProps, 'rotulo' | 'compacto' | 'erro' | 'abaixo' | 'editable' | 'prefixo'> & {
  value: string;
  onChangeText: (valor: string) => void;
  permiteNegativo?: boolean;
  opcional?: boolean;
  /** Botões que somam valores redondos (em reais) ao valor atual, para digitar menos. */
  atalhos?: number[];
};

export function CampoDinheiro({ value, onChangeText, permiteNegativo, opcional, atalhos, ...campo }: Props) {
  const exibido = value || TEXTO_VALOR_ZERO;
  const selecao = useRef<Selecao | null>(null);
  const [cursor, setCursor] = useState<Selecao>();
  const atual = parseValor(exibido);
  const centavosAtuais = atual.ok ? atual.centavos : 0;

  function somar(reais: number) {
    tatil.selecao();
    setCursor(undefined);
    onChangeText(mascararValor(centavosParaTexto(Math.min(VALOR_MAXIMO_CENTAVOS, Math.max(0, centavosAtuais) + reais * 100))));
  }

  const campoDeValor = (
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

  if (!atalhos?.length) return campoDeValor;
  return (
    <View>
      {campoDeValor}
      <View style={estilos.atalhos}>
        {atalhos.map((reais) => (
          <Pressable
            key={reais}
            accessibilityRole="button"
            accessibilityLabel={`Somar ${reais} reais`}
            disabled={campo.editable === false}
            onPress={() => somar(reais)}
            style={estilos.atalho}
          >
            <Text style={estilos.atalhoTexto}>+{reais}</Text>
          </Pressable>
        ))}
        {centavosAtuais > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Zerar valor"
            disabled={campo.editable === false}
            onPress={() => { tatil.selecao(); setCursor(undefined); onChangeText(opcional ? '' : TEXTO_VALOR_ZERO); }}
            style={[estilos.atalho, estilos.zerar]}
          >
            <Text style={estilos.zerarTexto}>Zerar</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  sinal: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'center' },
  textoSinal: { color: cores.textoSecundario, fontSize: 18 },
  atalhos: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: -4, marginBottom: 16 },
  atalho: {
    minHeight: 40, minWidth: 56, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center',
    borderRadius: raio.pilula, backgroundColor: cores.primariaSuave,
  },
  atalhoTexto: { fontSize: 14, fontWeight: '600', color: cores.primariaPressionada, fontVariant: ['tabular-nums'] },
  zerar: { backgroundColor: 'transparent' },
  zerarTexto: { fontSize: 14, fontWeight: '600', color: cores.textoSecundario },
});
