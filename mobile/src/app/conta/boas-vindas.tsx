import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Botao } from '@/components/conta/Botao';
import { Icone, type NomeIconeSistema } from '@/components/ui/Icone';
import { salvarContinuidadeSemConta } from '@/features/conta/onboarding';
import { useEntradaUnica } from '@/lib/movimento';
import { cores, raio } from '@/lib/theme';

const pontos: { icone: NomeIconeSistema; texto: string }[] = [
  { icone: 'despesa', texto: 'Registre gastos e receitas em segundos.' },
  { icone: 'metas', texto: 'Acompanhe metas e limites do mês.' },
  { icone: 'resumo', texto: 'Funciona sem internet: tudo fica salvo no aparelho.' },
];

/**
 * Primeiro acesso (UC10, RN06). "Criar conta" é a ação principal; entrar é a secundária;
 * usar sem conta continua a um toque, sem competir com as duas.
 */
export default function BoasVindas() {
  const { entrada } = useEntradaUnica('boas-vindas');

  function usarSemConta() {
    void salvarContinuidadeSemConta();
    router.replace('/');
  }

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <Animated.View entering={entrada(0)} style={estilos.marca}>
          <Image
            source={require('../../../assets/images/splash-icon.png')}
            style={estilos.logo}
            accessibilityIgnoresInvertColors
            accessible={false}
          />
          <Text style={estilos.nome}>UniCash</Text>
        </Animated.View>

        <Animated.View entering={entrada(1)}>
          <Text accessibilityRole="header" style={estilos.titulo}>
            Organize seu dinheiro, mesmo sem internet.
          </Text>
        </Animated.View>

        <View style={estilos.pontos}>
          {pontos.map((ponto, indice) => (
            <Animated.View key={ponto.texto} entering={entrada(indice + 2)} style={estilos.ponto}>
              <View style={estilos.pontoIcone}>
                <Icone nome={ponto.icone} tamanho={20} cor={cores.textoPrincipal} />
              </View>
              <Text style={estilos.pontoTexto}>{ponto.texto}</Text>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <Animated.View entering={entrada(5)} style={estilos.acoes}>
        <Botao rotulo="Criar conta" onPress={() => router.push('/conta/cadastro')} testID="ir-criar-conta" />
        <Botao rotulo="Já tenho conta" tipo="contorno" onPress={() => router.push('/conta/entrar')} testID="ir-entrar" />
        <Pressable
          accessibilityRole="button"
          accessibilityHint="Seus dados ficam só neste aparelho. Você pode criar uma conta depois."
          onPress={usarSemConta}
          style={estilos.semConta}
          testID="continuar-sem-conta"
        >
          <Text style={estilos.semContaTexto}>Usar sem conta por enquanto</Text>
          <Text style={estilos.semContaLegenda}>
            Seus dados ficam só neste aparelho. Você pode criar uma conta depois, em Perfil.
          </Text>
        </Pressable>
      </Animated.View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 32, paddingBottom: 16, gap: 24 },
  marca: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 48, height: 48, borderRadius: 12 },
  nome: { fontSize: 20, fontWeight: '600', color: cores.textoPrincipal },
  titulo: { fontSize: 30, lineHeight: 38, fontWeight: '600', color: cores.textoPrincipal, marginTop: 24 },
  pontos: { gap: 16 },
  ponto: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  pontoIcone: {
    width: 44, height: 44, borderRadius: raio.pilula, backgroundColor: cores.neutroSuave,
    alignItems: 'center', justifyContent: 'center',
  },
  pontoTexto: { flex: 1, fontSize: 15, lineHeight: 22, color: cores.textoSecundario },
  acoes: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16, gap: 12 },
  semConta: { minHeight: 48, alignItems: 'center', justifyContent: 'center', paddingTop: 4, gap: 4 },
  semContaTexto: { fontSize: 15, fontWeight: '600', color: cores.primaria },
  semContaLegenda: { fontSize: 13, lineHeight: 18, color: cores.textoSecundario, textAlign: 'center' },
});
