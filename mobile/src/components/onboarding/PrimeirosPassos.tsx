import { useCallback, useEffect, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BarraProgresso } from '@/components/ui/BarraProgresso';
import { Icone } from '@/components/ui/Icone';
import { Pressionavel } from '@/components/ui/Pressionavel';
import {
  consultarPrimeirosPassos,
  gravarMarca,
  MARCA_PRIMEIROS_PASSOS,
  type PrimeirosPassos as Estado,
} from '@/features/onboarding/marcas';
import { ouvirBaseAtualizada } from '@/lib/baseAtualizada';
import { tatil } from '@/lib/tatil';
import { cores, raio } from '@/lib/theme';

const passos = [
  { chave: 'despesa', texto: 'Registrar sua primeira despesa', rota: '/despesas/nova' },
  { chave: 'receita', texto: 'Registrar sua primeira receita', rota: '/receitas/nova' },
  { chave: 'meta', texto: 'Criar sua primeira meta', rota: '/metas/nova' },
] as const;

/**
 * Checklist "Primeiros passos" (onboarding no uso, sem tour obrigatório). Some quando a pessoa
 * dispensa ou fecha a comemoração depois de completar os três passos.
 */
export function PrimeirosPassos() {
  const [estado, setEstado] = useState<Estado | null>(null);

  const carregar = useCallback(() => {
    consultarPrimeirosPassos().then(setEstado, () => setEstado(null));
  }, []);

  useFocusEffect(carregar);
  useEffect(() => ouvirBaseAtualizada(carregar), [carregar]);

  if (!estado || estado.dispensado) return null;

  const feitos = passos.filter((passo) => estado[passo.chave]).length;
  const completo = feitos === passos.length;

  function dispensar() {
    setEstado((atual) => (atual ? { ...atual, dispensado: true } : atual));
    void gravarMarca(MARCA_PRIMEIROS_PASSOS).catch(() => {});
  }

  if (completo) {
    return (
      <View style={[estilos.cartao, estilos.completo]} accessibilityLiveRegion="polite">
        <Text accessibilityRole="header" style={estilos.titulo}>Tudo pronto!</Text>
        <Text style={estilos.texto}>Você já usa o essencial do UniCash. Continue registrando para ver seu mês ganhar forma.</Text>
        <Pressable accessibilityRole="button" onPress={() => { tatil.sucesso(); dispensar(); }} style={estilos.fechar}>
          <Text style={estilos.fecharTexto}>Fechar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={estilos.cartao} testID="primeiros-passos">
      <View style={estilos.topo}>
        <Text accessibilityRole="header" style={estilos.titulo}>Primeiros passos</Text>
        <Text style={estilos.contagem}>{feitos} de {passos.length}</Text>
      </View>
      <BarraProgresso percentual={(feitos / passos.length) * 100} cor={cores.sucesso} />
      {passos.map((passo) => {
        const feito = estado[passo.chave];
        return (
          <Pressionavel
            key={passo.chave}
            accessibilityRole="button"
            accessibilityState={{ checked: feito, disabled: feito }}
            accessibilityLabel={`${passo.texto}${feito ? ', concluído' : ''}`}
            disabled={feito}
            onPress={() => router.push(passo.rota)}
            style={estilos.passo}
          >
            <View style={[estilos.marca, feito && estilos.marcaFeita]}>
              {feito ? <Icone nome="marcado" tamanho={16} cor={cores.textoInverso} /> : null}
            </View>
            <Text style={[estilos.passoTexto, feito && estilos.passoFeito]}>{passo.texto}</Text>
            {!feito ? <Icone nome="abrir" tamanho={16} cor={cores.textoTerciario} style={estilos.seta} /> : null}
          </Pressionavel>
        );
      })}
      <Pressable accessibilityRole="button" onPress={dispensar} style={estilos.dispensar}>
        <Text style={estilos.dispensarTexto}>Dispensar</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: { backgroundColor: cores.superficie, borderRadius: 16, padding: 16, gap: 8, marginBottom: 16 },
  completo: { backgroundColor: cores.sucessoSuave },
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  titulo: { fontSize: 17, lineHeight: 24, fontWeight: '600', color: cores.textoPrincipal },
  contagem: { fontSize: 13, fontWeight: '600', color: cores.sucesso },
  texto: { fontSize: 14, lineHeight: 20, color: cores.textoSecundario },
  passo: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  marca: {
    width: 24, height: 24, borderRadius: raio.pilula, borderWidth: 2, borderColor: cores.bordaControle,
    alignItems: 'center', justifyContent: 'center',
  },
  marcaFeita: { backgroundColor: cores.sucesso, borderColor: cores.sucesso },
  passoTexto: { flex: 1, fontSize: 15, color: cores.textoPrincipal },
  passoFeito: { color: cores.textoSecundario, textDecorationLine: 'line-through' },
  seta: { transform: [{ rotate: '-90deg' }] },
  dispensar: { alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  dispensarTexto: { fontSize: 14, fontWeight: '600', color: cores.textoSecundario },
  fechar: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  fecharTexto: { fontSize: 15, fontWeight: '600', color: cores.primaria },
});
