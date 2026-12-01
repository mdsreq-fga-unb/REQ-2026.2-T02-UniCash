import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Icone } from '@/components/ui/Icone';
import { cores, raio } from '@/lib/theme';

/**
 * Voltar padrão das telas internas: seta de 48 × 48 pt, sempre no mesmo lugar (antes do título).
 * Aberta sem histórico (ex.: por notificação), volta para o Resumo.
 */
export function BotaoVoltar({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      hitSlop={4}
      onPress={onPress ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
      style={({ pressed }) => [estilos.botao, pressed && estilos.pressionado]}
    >
      <Icone nome="voltar" tamanho={24} cor={cores.textoPrincipal} />
    </Pressable>
  );
}

/** Agrupa o voltar e o título numa linha. */
export const estilosCabecalho = StyleSheet.create({
  grupo: { flexDirection: 'row', alignItems: 'center', gap: 4, flexShrink: 1, marginLeft: -12 },
});

const estilos = StyleSheet.create({
  botao: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: raio.pilula },
  pressionado: { backgroundColor: cores.neutroSuave },
});
