import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { cores, raio } from '@/lib/theme';

export interface CampoProps extends TextInputProps {
  rotulo: string;
  compacto?: boolean;
  aoPressionar?: () => void;
  erro?: string;
  prefixo?: string;
  /** Elemento à direita, dentro do campo (ex.: ícone de calendário). */
  acao?: React.ReactNode;
  /** Elemento logo abaixo do campo (ex.: atalho "Hoje"). */
  abaixo?: React.ReactNode;
}

export function Campo({ rotulo, erro, prefixo, acao, abaixo, compacto, style, aoPressionar, ...rest }: CampoProps) {
  return (
    <View style={[estilos.bloco, compacto && estilos.blocoCompacto]}>
      <Text style={[estilos.rotulo, compacto && estilos.rotuloCompacto]}>{rotulo}</Text>
      {aoPressionar ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={rotulo}
          accessibilityValue={{ text: rest.value || rest.placeholder }}
          onPress={aoPressionar}
          disabled={rest.editable === false}
          style={[estilos.entrada, compacto && estilos.entradaCompacta, erro && estilos.entradaErro]}
        >
          <Text style={[
            estilos.input, compacto && estilos.inputCompacto,
            !rest.value && { color: cores.textoTerciario },
          ]}>
            {rest.value || rest.placeholder}
          </Text>
          {acao}
        </Pressable>
      ) : (
        <View style={[estilos.entrada, compacto && estilos.entradaCompacta, erro && estilos.entradaErro]}>
          {prefixo ? <Text style={[estilos.prefixo, compacto && estilos.prefixoCompacto]}>{prefixo}</Text> : null}
          <TextInput
            style={[estilos.input, compacto && estilos.inputCompacto, style]}
            placeholderTextColor={cores.textoTerciario}
            accessibilityLabel={rotulo}
            {...rest}
          />
          {acao}
        </View>
      )}
      {abaixo}
      {erro ? (
        <Text style={estilos.erro} accessibilityRole="alert">
          {erro}
        </Text>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  bloco: { marginBottom: 14 },
  rotulo: { fontSize: 13, fontWeight: '600', color: cores.textoPrincipal, marginBottom: 6 },
  entrada: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: cores.bordaControle,
    borderRadius: raio.campo,
    backgroundColor: cores.fundo,
    paddingHorizontal: 14,
  },
  entradaErro: { borderColor: cores.erro },
  prefixo: { fontSize: 15, color: cores.textoSecundario, marginRight: 8 },
  input: { flex: 1, fontSize: 15, color: cores.textoPrincipal, paddingVertical: 12 },
  blocoCompacto: { marginBottom: 12 },
  rotuloCompacto: { fontSize: 12, fontWeight: '500', color: cores.textoSecundario, marginBottom: 4 },
  entradaCompacta: { paddingHorizontal: 12, minHeight: 44 },
  prefixoCompacto: { color: cores.textoSecundario },
  inputCompacto: { paddingVertical: 10 },
  erro: { color: cores.erro, fontSize: 12, marginTop: 4 },
});
