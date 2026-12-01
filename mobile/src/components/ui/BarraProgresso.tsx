import { useEffect } from 'react';
import { StyleSheet, View, type DimensionValue } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { animacoesAtivas, curvaSaida, duracao } from '@/lib/movimento';
import { cores, raio } from '@/lib/theme';

/**
 * Barra de progresso que anima até o percentual quando o valor muda.
 * O percentual é limitado a 0–100; o texto com o valor fica com quem usa a barra.
 */
export function BarraProgresso({ percentual, cor = cores.primaria, altura = 8, animarEntrada = false, testID }: {
  percentual: number;
  cor?: string;
  altura?: number;
  /** Cresce a partir do zero ao aparecer (só na primeira abertura da tela). Mudanças de valor sempre animam. */
  animarEntrada?: boolean;
  testID?: string;
}) {
  const alvo = Math.max(0, Math.min(100, percentual));
  const largura = useSharedValue(animacoesAtivas && animarEntrada ? 0 : alvo);

  useEffect(() => {
    largura.set(animacoesAtivas
      ? withTiming(alvo, { duration: duracao.lenta * 1.5, easing: curvaSaida, reduceMotion: ReduceMotion.System })
      : alvo);
  }, [alvo, largura]);

  const estilo = useAnimatedStyle(() => ({ width: `${largura.get()}%` as DimensionValue }));

  return (
    <View style={[estilos.trilha, { height: altura }]} testID={testID}>
      <Animated.View style={[estilos.cheia, { backgroundColor: cor }, estilo]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  trilha: { borderRadius: raio.pilula, backgroundColor: cores.trilha, overflow: 'hidden' },
  cheia: { height: '100%', borderRadius: raio.pilula },
});
