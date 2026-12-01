import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { curvaSaida, duracao } from '@/lib/movimento';

const PressableAnimado = Animated.createAnimatedComponent(Pressable);

/**
 * Pressable com resposta física ao toque: encolhe levemente ao pressionar e volta ao soltar.
 * Com "Reduzir movimento" ligado, a escala não muda (o estado pressionado continua no estilo).
 */
export function Pressionavel({ escala = 0.97, onPressIn, onPressOut, style, ...props }: Omit<PressableProps, 'style'> & {
  escala?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const reduzir = useReducedMotion();
  const valor = useSharedValue(1);
  const animado = useAnimatedStyle(() => ({ transform: [{ scale: valor.get() }] }));

  return (
    <PressableAnimado
      {...props}
      onPressIn={(evento) => {
        if (!reduzir) valor.set(withTiming(escala, { duration: duracao.rapida, easing: curvaSaida }));
        onPressIn?.(evento);
      }}
      onPressOut={(evento) => {
        valor.set(withTiming(1, { duration: duracao.padrao, easing: curvaSaida }));
        onPressOut?.(evento);
      }}
      style={[style, animado]}
    />
  );
}
