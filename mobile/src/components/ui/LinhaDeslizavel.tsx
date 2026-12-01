import { useRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import ReanimatedSwipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';

import { tatil } from '@/lib/tatil';
import { cores } from '@/lib/theme';

/**
 * Linha de lista com ações reveladas por gesto: deslizar para a esquerda mostra "Excluir",
 * para a direita mostra "Editar". O gesto é um atalho: as mesmas ações existem no detalhe,
 * no toque longo e como ações de acessibilidade da própria linha (quem renderiza a linha as expõe).
 */
export function LinhaDeslizavel({ onEditar, onExcluir, children }: {
  onEditar: () => void;
  onExcluir: () => void;
  children: ReactNode;
}) {
  const swipe = useRef<SwipeableMethods>(null);

  function executar(acao: () => void) {
    swipe.current?.close();
    acao();
  }

  return (
    <ReanimatedSwipeable
      ref={swipe}
      friction={2}
      leftThreshold={64}
      rightThreshold={64}
      overshootLeft={false}
      overshootRight={false}
      onSwipeableWillOpen={() => tatil.selecao()}
      renderLeftActions={() => (
        <Pressable accessible={false} onPress={() => executar(onEditar)} style={[estilos.acao, estilos.editar]}>
          <Text style={estilos.acaoTexto}>Editar</Text>
        </Pressable>
      )}
      renderRightActions={() => (
        <Pressable accessible={false} onPress={() => executar(onExcluir)} style={[estilos.acao, estilos.excluir]}>
          <Text style={estilos.acaoTexto}>Excluir</Text>
        </Pressable>
      )}
    >
      {children}
    </ReanimatedSwipeable>
  );
}

const estilos = StyleSheet.create({
  acao: { width: 96, alignItems: 'center', justifyContent: 'center' },
  editar: { backgroundColor: cores.primaria },
  excluir: { backgroundColor: cores.erro },
  acaoTexto: { color: cores.textoInverso, fontSize: 14, fontWeight: '600' },
});
