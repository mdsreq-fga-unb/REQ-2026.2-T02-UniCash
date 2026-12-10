import { useEffect, useState, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  ReduceMotion,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { animacoesAtivas, curvaSaida, duracao } from '@/lib/movimento';
import { cores, raio } from '@/lib/theme';

/**
 * Folha que sobe de baixo com o véu esmaecendo. Fecha tocando fora, no botão de rodapé
 * ou no voltar do Android. Ao fechar, continua montada até a animação de saída terminar.
 */
export function FolhaInferior({ visivel, titulo, onFechar, rotuloFechar = 'Cancelar', children }: {
  visivel: boolean;
  titulo: string;
  onFechar: () => void;
  rotuloFechar?: string;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const progresso = useSharedValue(0);
  const [saindo, setSaindo] = useState(false);
  const [visivelAnterior, setVisivelAnterior] = useState(visivel);
  if (visivelAnterior !== visivel) {
    setVisivelAnterior(visivel);
    setSaindo(!visivel && animacoesAtivas);
  }
  const montada = visivel || saindo;

  useEffect(() => {
    if (visivel) {
      progresso.set(animacoesAtivas
        ? withTiming(1, { duration: duracao.padrao + 50, easing: curvaSaida, reduceMotion: ReduceMotion.System })
        : 1);
    } else if (animacoesAtivas) {
      progresso.set(withTiming(0, { duration: duracao.rapida + 50, easing: curvaSaida, reduceMotion: ReduceMotion.System },
        (terminou) => { if (terminou) runOnJS(setSaindo)(false); }));
    } else {
      progresso.set(0);
    }
  }, [visivel, progresso]);

  const estiloVeu = useAnimatedStyle(() => ({ opacity: progresso.get() }));
  const estiloFolha = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progresso.get(), [0, 1], [400, 0]) }],
  }));

  return (
    <Modal visible={montada} transparent animationType="none" statusBarTranslucent onRequestClose={onFechar}>
      <Animated.View style={[StyleSheet.absoluteFill, estilos.veu, estiloVeu]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onFechar} accessibilityLabel="Fechar" accessibilityRole="button" />
      </Animated.View>
      <Animated.View style={[estilos.folha, { paddingBottom: 16 + insets.bottom }, estiloFolha]} accessibilityViewIsModal>
        <View style={estilos.alca} />
        <Text accessibilityRole="header" style={estilos.titulo}>{titulo}</Text>
        {children}
        <Pressable accessibilityRole="button" onPress={onFechar} style={estilos.fechar}>
          <Text style={estilos.fecharTexto}>{rotuloFechar}</Text>
        </Pressable>
      </Animated.View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  veu: { backgroundColor: cores.veu },
  folha: {
    position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '85%',
    backgroundColor: cores.fundo, borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 16, paddingTop: 8, gap: 8,
    shadowColor: cores.secundaria, shadowOpacity: 0.2, shadowRadius: 24, shadowOffset: { width: 0, height: -6 }, elevation: 12,
  },
  alca: { alignSelf: 'center', width: 40, height: 4, borderRadius: raio.pilula, backgroundColor: cores.trilha, marginBottom: 8 },
  titulo: { fontSize: 17, lineHeight: 24, fontWeight: '600', color: cores.textoPrincipal, marginBottom: 4 },
  fechar: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  fecharTexto: { fontSize: 15, fontWeight: '600', color: cores.primaria },
});
