import { useEffect } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { entradaEmCascata } from '@/lib/movimento';
import { cores, raio } from '@/lib/theme';

/**
 * Aviso temporário no rodapé, com ação opcional (ex.: "Desfazer"). Anuncia o texto ao leitor de
 * tela. Quem usa controla a visibilidade e o tempo; este componente só exibe.
 */
export function Snackbar({ texto, acao, onAcao, distanciaDoRodape = 16 }: {
  texto: string;
  acao?: string;
  onAcao?: () => void;
  distanciaDoRodape?: number;
}) {
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(acao ? `${texto}. ${acao} disponível.` : texto);
  }, [texto, acao]);

  return (
    <Animated.View
      entering={entradaEmCascata(0)}
      style={[estilos.caixa, { bottom: distanciaDoRodape }]}
      accessibilityLiveRegion="polite"
      testID="snackbar"
    >
      <Text style={estilos.texto} numberOfLines={2}>{texto}</Text>
      {acao && onAcao ? (
        <Pressable accessibilityRole="button" onPress={onAcao} style={estilos.acao} hitSlop={8}>
          <Text style={estilos.acaoTexto}>{acao}</Text>
        </Pressable>
      ) : null}
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  caixa: {
    position: 'absolute', left: 16, right: 16, minHeight: 52, paddingLeft: 16, paddingRight: 8,
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: cores.secundaria, borderRadius: raio.cartao,
    shadowColor: cores.secundaria, shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  texto: { flex: 1, color: cores.sobreEscuro, fontSize: 14, lineHeight: 20 },
  acao: { minHeight: 44, minWidth: 44, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  acaoTexto: { color: cores.sobreEscuroSuave, fontSize: 14, fontWeight: '600' },
});
