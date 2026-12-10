import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cores, raio, botao } from '@/lib/theme';

export function TelaTutorial({ children, centralizar = true }: { children: ReactNode; centralizar?: boolean }) {
  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView contentContainerStyle={[estilos.conteudo, centralizar && estilos.centralizado]}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function AcaoTutorial({ texto, onPress, principal, disabled }: {
  texto: string;
  onPress: () => void;
  principal?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[estilos.botao, principal && estilos.principal, disabled && estilos.desabilitado]}
    >
      {/* Uma linha só: botões lado a lado ficam sempre com a mesma altura. */}
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85}
        style={[estilos.botaoTexto, principal && estilos.principalTexto]}>{texto}</Text>
    </Pressable>
  );
}

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { flexGrow: 1, padding: 20, gap: 16 },
  centralizado: { justifyContent: 'center' },
  titulo: { color: cores.textoPrincipal, fontSize: 28, fontWeight: '700' },
  texto: { color: cores.textoSecundario, fontSize: 16, lineHeight: 24 },
  progresso: { color: cores.textoSecundario, fontWeight: '700', fontSize: 14 },
  cartao: { gap: 8, padding: 16, borderRadius: raio.cartao, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.bordaSutil },
  termo: { color: cores.textoPrincipal, fontWeight: '700', fontSize: 16 },
  erro: { color: cores.erro, fontSize: 16 },
  botao: { ...botao.medidas, borderColor: cores.bordaControle },
  botaoTexto: { ...botao.texto, color: cores.textoPrincipal, textAlign: 'center' },
  principal: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  principalTexto: { color: cores.textoInverso },
  desabilitado: { opacity: 0.6 },
});
