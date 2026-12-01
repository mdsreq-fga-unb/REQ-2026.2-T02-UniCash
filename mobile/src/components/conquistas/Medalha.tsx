import { StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Icone, type NomeIconeSistema } from '@/components/ui/Icone';
import { NOME_NIVEL, type NivelMedalha } from '@/features/conquistas/niveis';
import type { MarcoId } from '@/features/conquistas/types';
import { animacoesAtivas } from '@/lib/movimento';
import { cores, paletaConquistas, paletaMedalhas, raio } from '@/lib/theme';

/** Ícone e fita de cada marco; o metal vem do nível. */
export const APARENCIA_MARCO: Record<MarcoId, { fita: string; icone: NomeIconeSistema }> = {
  'no-verde': { ...paletaConquistas['no-verde'], icone: 'subida' },
  'primeira-meta': { ...paletaConquistas['primeira-meta'], icone: 'bandeira' },
};

/**
 * Medalha do selo: duas fitas na cor do marco, aro e disco no metal do nível (bronze, prata, ouro),
 * um anel gravado e um reflexo no alto, com o ícone do marco no centro.
 * A altura total inclui as fitas: `tamanho` × 1,3.
 */
export function Medalha({ marco, nivel, tamanho = 48, animarEntrada = false }: {
  marco: MarcoId;
  nivel: NivelMedalha;
  tamanho?: number;
  animarEntrada?: boolean;
}) {
  const { fita, icone } = APARENCIA_MARCO[marco];
  const metal = paletaMedalhas[nivel];
  const t = tamanho;
  const larguraFita = Math.round(t * 0.26);
  const alturaFita = Math.round(t * 0.5);
  const borda = Math.max(1, Math.round(t * 0.035));
  const anel = Math.round(t * 0.07);

  return (
    <Animated.View
      entering={animarEntrada && animacoesAtivas ? ZoomIn.springify().damping(12) : undefined}
      style={{ width: t, height: Math.round(t * 1.3) }}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      {/* Fitas: saem de trás do disco e terminam em ponta (recorte em "V" na cor do fundo). */}
      {[-1, 1].map((lado) => (
        <View
          key={lado}
          style={[estilos.fita, {
            width: larguraFita,
            height: alturaFita,
            top: Math.round(t * 0.72),
            left: t / 2 - larguraFita / 2 + lado * larguraFita * 0.42,
            backgroundColor: fita,
            transform: [{ rotate: `${lado * 16}deg` }],
          }]}
        >
          <View style={[estilos.listra, { width: Math.max(1, Math.round(larguraFita * 0.14)) }]} />
          <View
            style={[estilos.recorte, {
              borderLeftWidth: larguraFita / 2,
              borderRightWidth: larguraFita / 2,
              borderBottomWidth: Math.round(larguraFita * 0.45),
            }]}
          />
        </View>
      ))}

      {/* Aro, anel claro e disco no metal do nível. */}
      <View style={[estilos.redondo, { width: t, height: t, borderRadius: t / 2, backgroundColor: metal.aro, padding: borda }]}>
        <View style={[estilos.redondo, estilos.cheio, { borderRadius: t / 2, backgroundColor: metal.brilho, padding: anel }]}>
          <View style={[estilos.redondo, estilos.cheio, estilos.recortado, { borderRadius: t / 2, backgroundColor: metal.base }]}>
            <View
              style={[estilos.reflexo, {
                width: t * 0.62,
                height: t * 0.28,
                borderRadius: t,
                top: -t * 0.06,
                left: t * 0.02,
              }]}
            />
            <View
              style={[estilos.gravado, {
                borderRadius: t / 2,
                borderColor: metal.aro,
                borderWidth: Math.max(1, t * 0.018),
                margin: Math.round(t * 0.06),
              }]}
            />
            <Icone nome={icone} tamanho={Math.round(t * 0.36)} cor={metal.tinta} ativo />
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

/** Rótulo do metal: "Ouro", "Prata", "Bronze", nas cores do próprio metal. */
export function EtiquetaNivel({ nivel, prefixo = '' }: { nivel: NivelMedalha; prefixo?: string }) {
  const metal = paletaMedalhas[nivel];
  return (
    <View style={[estilos.etiqueta, { backgroundColor: metal.brilho, borderColor: metal.aro }]}>
      <Text style={[estilos.etiquetaTexto, { color: metal.tinta }]}>{prefixo}{NOME_NIVEL[nivel]}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  redondo: { alignItems: 'center', justifyContent: 'center' },
  cheio: { flex: 1, alignSelf: 'stretch' },
  recortado: { overflow: 'hidden' },
  fita: { position: 'absolute', alignItems: 'center', borderTopLeftRadius: 2, borderTopRightRadius: 2 },
  listra: { flex: 1, backgroundColor: 'rgba(255,255,255,0.35)' },
  recorte: {
    position: 'absolute', bottom: 0, left: 0, width: 0, height: 0,
    borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: cores.fundo,
  },
  reflexo: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.32)', transform: [{ rotate: '-18deg' }] },
  gravado: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, opacity: 0.45 },
  etiqueta: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: raio.pilula, borderWidth: 1 },
  etiquetaTexto: { fontSize: 12, fontWeight: '700', letterSpacing: 0.3 },
});
