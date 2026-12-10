import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { animacoesAtivas, curvaSaida } from '@/lib/movimento';
import { cores } from '@/lib/theme';

const TAMANHO_SPLASH = 200; // o mesmo do expo-splash-screen (app.json): a troca é imperceptível
const TAMANHO_FINAL = 104;

/** Tempo mínimo da abertura: o preparo local costuma ser instantâneo e o logo sumiria sem ser visto. */
const TEMPO_MINIMO_MS = 1600;

/**
 * Abertura do app: continua a splash nativa. O logo encolhe e sobe, o nome aparece e o logo
 * "respira" até os dados ficarem prontos (e por pelo menos 1,6 s). Depois a camada some com um
 * leve zoom. Com "Reduzir movimento", o logo fica parado no lugar final e a camada só esmaece.
 */
export function AberturaLogo({ pronto }: { pronto: boolean }) {
  const reduzir = useReducedMotion();
  const movimento = animacoesAtivas && !reduzir;
  const fator = TAMANHO_FINAL / TAMANHO_SPLASH;
  const [visivel, setVisivel] = useState(true);
  const [minimoCumprido, setMinimoCumprido] = useState(!animacoesAtivas);
  const escala = useSharedValue(movimento ? 1 : fator);
  const subida = useSharedValue(movimento ? 0 : -36);
  const nome = useSharedValue(movimento ? 0 : 1);
  const camada = useSharedValue(1);
  const saindo = pronto && minimoCumprido;

  useEffect(() => {
    if (minimoCumprido) return;
    const espera = setTimeout(() => setMinimoCumprido(true), TEMPO_MINIMO_MS);
    return () => clearTimeout(espera);
  }, [minimoCumprido]);

  useEffect(() => {
    if (!movimento) return;
    escala.set(withSequence(
      withTiming(fator, { duration: 560, easing: curvaSaida }),
      // "Respira" enquanto prepara: 4% maior e de volta, sem parar.
      withRepeat(withSequence(
        withTiming(fator * 1.04, { duration: 700, easing: Easing.inOut(Easing.quad) }),
        withTiming(fator, { duration: 700, easing: Easing.inOut(Easing.quad) }),
      ), -1, false),
    ));
    subida.set(withTiming(-36, { duration: 560, easing: curvaSaida }));
    nome.set(withDelay(280, withTiming(1, { duration: 400, easing: curvaSaida })));
  }, [movimento, fator, escala, subida, nome]);

  useEffect(() => {
    if (!saindo || !animacoesAtivas) return;
    if (movimento) escala.set(withTiming(fator * 1.25, { duration: 420, easing: curvaSaida }));
    // Esmaecer não é movimento: vale também com "Reduzir movimento" ligado.
    camada.set(withTiming(0, { duration: 420, easing: curvaSaida, reduceMotion: ReduceMotion.Never }, (terminou) => {
      if (terminou) runOnJS(setVisivel)(false);
    }));
  }, [saindo, movimento, fator, escala, camada]);

  const estiloCamada = useAnimatedStyle(() => ({ opacity: camada.get() }));
  const estiloLogo = useAnimatedStyle(() => ({
    transform: [{ translateY: subida.get() }, { scale: escala.get() }],
  }));
  const estiloNome = useAnimatedStyle(() => ({
    opacity: nome.get(),
    transform: [{ translateY: (1 - nome.get()) * 8 }],
  }));

  // Nos testes (sem animações), some assim que os dados ficam prontos.
  if (!visivel || (saindo && !animacoesAtivas)) return null;

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, estilos.camada, estiloCamada]}
      pointerEvents={saindo ? 'none' : 'auto'}
      accessibilityViewIsModal={!saindo}
    >
      <Animated.View style={estiloLogo}>
        <Image
          source={require('../../../assets/images/splash-icon.png')}
          style={estilos.logo}
          accessible={false}
        />
      </Animated.View>
      <Animated.View style={[estilos.textos, estiloNome]}>
        <Text style={estilos.nome} accessibilityRole="header">UniCash</Text>
        <Text style={estilos.texto}>Preparando seus dados locais…</Text>
      </Animated.View>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  camada: { zIndex: 2, elevation: 2, alignItems: 'center', justifyContent: 'center', backgroundColor: cores.fundo },
  logo: { width: TAMANHO_SPLASH, height: TAMANHO_SPLASH, borderRadius: 44 },
  textos: { position: 'absolute', top: '50%', marginTop: 40, alignItems: 'center', gap: 6 },
  nome: { fontSize: 28, lineHeight: 34, fontWeight: '600', color: cores.textoPrincipal },
  texto: { fontSize: 14, color: cores.textoSecundario },
});
