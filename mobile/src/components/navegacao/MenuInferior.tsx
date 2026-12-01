import { useEffect, useState } from 'react';
import { router, usePathname } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icone, type NomeIconeSistema } from '@/components/ui/Icone';
import { animacoesAtivas, curvaSaida, duracao } from '@/lib/movimento';
import { tatil } from '@/lib/tatil';
import { cores, raio } from '@/lib/theme';

const abas = [
  { rota: '/', rotulo: 'Resumo', icone: 'resumo' },
  { rota: '/movimentacoes', rotulo: 'Movimentações', icone: 'movimentacoes' },
  { rota: '/metas', rotulo: 'Metas', icone: 'metas' },
  { rota: '/perfil', rotulo: 'Perfil', icone: 'perfil' },
] as const satisfies readonly { rota: string; rotulo: string; icone: NomeIconeSistema }[];

const LARGURA_INDICADOR = 56;

export function MenuInferior() {
  const caminho = usePathname();
  const indiceAtivo = abas.findIndex(({ rota }) => rota === caminho);
  const [larguraAba, setLarguraAba] = useState(0);
  const posicao = useSharedValue(0);

  // O indicador desliza até a aba ativa; na primeira medição ele já nasce no lugar.
  useEffect(() => {
    if (indiceAtivo < 0 || larguraAba === 0) return;
    const destino = indiceAtivo * larguraAba + (larguraAba - LARGURA_INDICADOR) / 2;
    posicao.set(animacoesAtivas && posicao.get() !== 0
      ? withTiming(destino, { duration: duracao.padrao, easing: curvaSaida })
      : destino);
  }, [indiceAtivo, larguraAba, posicao]);

  const estiloIndicador = useAnimatedStyle(() => ({ transform: [{ translateX: posicao.get() }] }));

  if (indiceAtivo < 0) return null;

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={estilos.menu}>
      <View
        style={estilos.abas}
        accessibilityRole="tablist"
        onLayout={(evento) => setLarguraAba(evento.nativeEvent.layout.width / abas.length)}
      >
        {larguraAba > 0 ? <Animated.View pointerEvents="none" style={[estilos.indicador, estiloIndicador]} /> : null}
        {abas.map(({ rota, rotulo, icone }, indice) => {
          const ativa = indice === indiceAtivo;
          return (
            <Pressable
              key={rota}
              accessibilityRole="tab"
              accessibilityLabel={rotulo}
              accessibilityState={{ selected: ativa }}
              onPress={() => {
                if (ativa) return;
                tatil.selecao();
                if (rota === '/') router.dismissTo('/');
                else if (caminho === '/') router.push(rota);
                else router.replace(rota);
              }}
              style={estilos.aba}
            >
              <View style={estilos.icone}>
                <Icone nome={icone} ativo={ativa} tamanho={22} cor={ativa ? cores.primaria : cores.textoSecundario} />
              </View>
              <Text
                numberOfLines={1}
                maxFontSizeMultiplier={1.3}
                style={[estilos.rotulo, ativa && estilos.ativa]}
              >
                {rotulo}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  menu: { backgroundColor: cores.fundo, borderTopColor: cores.bordaSutil, borderTopWidth: StyleSheet.hairlineWidth },
  abas: { flexDirection: 'row' },
  aba: { flex: 1, minHeight: 64, gap: 4, paddingTop: 8, paddingBottom: 6, alignItems: 'center', justifyContent: 'flex-start' },
  icone: { width: LARGURA_INDICADOR, height: 32, alignItems: 'center', justifyContent: 'center' },
  indicador: {
    position: 'absolute', top: 8, left: 0, width: LARGURA_INDICADOR, height: 32,
    borderRadius: raio.pilula, backgroundColor: cores.primariaTom,
  },
  rotulo: { fontSize: 12, lineHeight: 16, color: cores.textoSecundario, textAlign: 'center' },
  ativa: { fontWeight: '600', color: cores.primaria },
});
