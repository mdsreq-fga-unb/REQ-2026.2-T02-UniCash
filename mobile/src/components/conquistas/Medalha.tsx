import { StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Icone, type NomeIconeSistema } from '@/components/ui/Icone';
import type { MarcoId } from '@/features/conquistas/types';
import { animacoesAtivas } from '@/lib/movimento';
import { cores, paletaConquistas } from '@/lib/theme';

/**
 * Cor e ícone de cada marco: "no verde" usa o verde de saldo positivo; "primeira meta", o âmbar
 * de troféu. Cores em `paletaConquistas` (theme).
 */
export const APARENCIA_MARCO: Record<MarcoId, { cor: string; anel: string; icone: NomeIconeSistema }> = {
  'no-verde': { ...paletaConquistas['no-verde'], icone: 'subida' },
  'primeira-meta': { ...paletaConquistas['primeira-meta'], icone: 'bandeira' },
};

/** Medalha do selo: disco colorido com ícone, dentro de um anel claro da mesma cor. */
export function Medalha({ marco, tamanho = 48, animarEntrada = false }: {
  marco: MarcoId;
  tamanho?: number;
  animarEntrada?: boolean;
}) {
  const aparencia = APARENCIA_MARCO[marco];
  const anel = Math.round(tamanho * 0.12);
  return (
    <Animated.View
      entering={animarEntrada && animacoesAtivas ? ZoomIn.springify().damping(12) : undefined}
      style={[estilos.anel, { width: tamanho, height: tamanho, borderRadius: tamanho / 2, padding: anel, backgroundColor: aparencia.anel }]}
      accessible={false}
    >
      <View style={[estilos.disco, { borderRadius: tamanho / 2, backgroundColor: aparencia.cor }]}>
        <Icone nome={aparencia.icone} tamanho={Math.round(tamanho * 0.45)} cor={cores.textoInverso} ativo />
      </View>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  anel: { alignItems: 'center', justifyContent: 'center' },
  disco: { flex: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
});
