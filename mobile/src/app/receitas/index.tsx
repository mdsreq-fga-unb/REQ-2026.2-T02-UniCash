import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSessao } from '@/features/conta/sessao';
import { cores, raio, botao } from '@/lib/theme';
import { FiltroReceitas } from '@/components/receitas/FiltroReceitas';
import { ReceitaItem } from '@/components/receitas/ReceitaItem';
import { formatarBRL } from '@/features/receitas/money';
import { type Feedback } from '@/lib/feedback';
import { ouvirBaseAtualizada } from '@/lib/baseAtualizada';
import { contarPendentes } from '@/features/receitas/pendencias';
import { useReceitas } from '@/features/receitas/useReceitas';
import {
  consumirAcessoNegado,
  FalhaLeituraCatalogoSincronizacao,
  sincronizarPendentes,
} from '@/features/receitas/sync';
import { MSG } from '@/features/receitas/validation';
import type { Filtro } from '@/features/receitas/types';
import { lerMesDeParametros } from '@/features/receitas/dates';
import Animated from 'react-native-reanimated';
import { useEntradaUnica } from '@/lib/movimento';
import { BotaoVoltar, estilosCabecalho } from '@/components/ui/BotaoVoltar';
import { useConfirmacaoDeRetorno } from '@/components/ui/useAvisoDesfazer';

function filtroMesCorrente(): Filtro {
  const n = new Date();
  return { modo: 'mes', ano: n.getFullYear(), mes: n.getMonth() + 1 };
}

export default function ListaReceitas() {
  const sessao = useSessao();
  return <Conteudo key={sessao.status === 'ativa' ? sessao.uid : 'local'} />;
}

function Conteudo() {
  // Itens entram em cascata só na primeira abertura da lista na sessão.
  const { entrada } = useEntradaUnica('receitas');
  // Vindo do resumo (UC03), abre no mês que estava selecionado lá.
  const params = useLocalSearchParams<{ ano?: string; mes?: string }>();
  const [filtro, setFiltro] = useState<Filtro>(() => {
    const doResumo = lerMesDeParametros(params.ano, params.mes);
    return doResumo ? { modo: 'mes', ...doResumo } : filtroMesCorrente();
  });
  const { itens, total, carregando, erroLeitura, recarregar } = useReceitas(filtro);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  // Confirmação de criar, editar ou excluir, com "Desfazer" quando houver; erros seguem no aviso do topo.
  const confirmacao = useConfirmacaoDeRetorno({ distanciaDoRodape: 88, aoReceberErro: setFeedback });
  const [pendentes, setPendentes] = useState(0);

  const atualizarPendentes = useCallback(async () => {
    try {
      setPendentes(await contarPendentes());
    } catch {
      // indicador é informativo
    }
  }, []);

  useEffect(() => ouvirBaseAtualizada(() => {
    void recarregar();
    void atualizarPendentes();
  }), [recarregar, atualizarPendentes]);

  // Ao voltar de outra tela: mostra mensagem pendente, recarrega e tenta sincronizar (EX05).
  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      void recarregar();
      void atualizarPendentes();

      void sincronizarPendentes()
        .then((mudou) => {
          if (!ativo) return;

          if (mudou) void recarregar();
          // EX07: a nuvem negou o acesso; os dados locais seguem intactos.
          if (consumirAcessoNegado()) {
            setFeedback({ tipo: 'erro', texto: MSG.acessoNegado });
          }
        })
        .catch((erro) => {
          if (erro instanceof FalhaLeituraCatalogoSincronizacao) {
            console.warn(
              'Sincronização em segundo plano: falha ao ler o catálogo local na lista de receitas.',
              erro,
            );
          } else {
            console.error(
              'Falha inesperada ao sincronizar pendências na lista de receitas.',
              erro,
            );
          }

          if (!ativo) return;

          // Consome apenas uma negação real anterior; não marca novo acesso negado.
          if (consumirAcessoNegado()) {
            setFeedback({ tipo: 'erro', texto: MSG.acessoNegado });
          }
        })
        .finally(() => {
          if (ativo) void atualizarPendentes();
        });

      return () => {
        ativo = false;
      };
    }, [recarregar, atualizarPendentes]),
  );

  return (
    <SafeAreaView style={estilos.tela} edges={['top']}>
      <View style={estilos.cabecalho}>
        <View style={estilosCabecalho.grupo}>
          <BotaoVoltar />
          <Text style={estilos.titulo} accessibilityRole="header">Receitas</Text>
        </View>
        {pendentes > 0 ? (
          <View style={estilos.pendentes}>
            <Text style={estilos.pendentesTexto}>
              ↻ {pendentes} {pendentes === 1 ? 'pendente' : 'pendentes'}
            </Text>
          </View>
        ) : null}
      </View>

      <FlatList
        data={itens}
        keyExtractor={(r) => r.id}
        contentContainerStyle={estilos.conteudo}
        ListHeaderComponent={
          <View>
            {feedback ? (
              <View style={[estilos.banner, feedback.tipo === 'erro' ? estilos.bannerErro : estilos.bannerOk]}>
                <Text style={estilos.bannerTexto}>
                  {feedback.tipo === 'erro' ? '!  ' : '✓  '}
                  {feedback.texto}
                </Text>
              </View>
            ) : null}

            <View style={estilos.chips}>
              <FiltroReceitas filtro={filtro} onChange={setFiltro} />
            </View>

            <View style={estilos.total}>
              <Text style={estilos.totalRotulo}>Receitas</Text>
              <Text style={estilos.totalValor}>+ {formatarBRL(total)}</Text>
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={index < 12 ? entrada(index) : undefined}>
            <ReceitaItem
              receita={item}
              onPress={() => router.push({ pathname: '/receitas/[id]', params: { id: item.id } })}
            />
          </Animated.View>
        )}
        ListFooterComponent={
          itens.length > 0 ? (
            <Text style={estilos.dica}>Toque em uma receita para consultar, editar ou excluir.</Text>
          ) : undefined
        }
        ListEmptyComponent={
          carregando ? (
            <ActivityIndicator color={cores.primaria} style={{ marginTop: 32 }} />
          ) : erroLeitura ? (
            <View style={estilos.vazio}>
              <Text style={estilos.erro}>{MSG.falhaLeitura}</Text>
              <Pressable onPress={() => void recarregar()} style={estilos.tentar} accessibilityRole="button">
                <Text style={estilos.tentarTexto}>Tentar novamente</Text>
              </Pressable>
            </View>
          ) : (
            <View style={estilos.vazio}>
              <Text style={estilos.vazioTitulo}>Nenhuma receita neste período</Text>
              <Text style={estilos.vazioTexto}>Toque em + para registrar uma receita.</Text>
            </View>
          )
        }
      />

      <Pressable
        onPress={() => router.push('/receitas/nova')}
        style={estilos.fab}
        accessibilityRole="button"
        accessibilityLabel="Nova receita"
      >
        <Text style={estilos.fabTexto}>+</Text>
      </Pressable>
      {confirmacao.aviso}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
  },
  titulo: { fontSize: 20, fontWeight: '700', color: cores.textoPrincipal },
  pendentes: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: cores.alerta,
    backgroundColor: cores.alertaSuave,
    borderRadius: raio.pilula,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pendentesTexto: { fontSize: 12, color: cores.alerta, fontWeight: '600' },
  conteudo: { paddingHorizontal: 20, paddingBottom: 110 },
  banner: { borderRadius: raio.cartao, padding: 14, marginBottom: 12 },
  bannerOk: { backgroundColor: cores.primaria },
  bannerErro: { backgroundColor: cores.erro },
  bannerTexto: { color: cores.textoInverso, fontSize: 13, fontWeight: '600' },
  chips: { flexDirection: 'row', marginBottom: 12 },
  total: {
    backgroundColor: cores.superficie,
    borderRadius: raio.cartao,
    padding: 14,
    marginBottom: 6,
  },
  totalRotulo: { fontSize: 12, color: cores.textoSecundario },
  totalValor: { fontSize: 18, fontWeight: '800', color: cores.receita, marginTop: 2 },
  dica: { fontSize: 12, color: cores.textoSecundario, textAlign: 'center', marginTop: 16 },
  vazio: { alignItems: 'center', paddingVertical: 40 },
  vazioTitulo: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal },
  vazioTexto: { fontSize: 14, color: cores.textoSecundario, marginTop: 6, textAlign: 'center' },
  erro: { color: cores.erro, fontSize: 14, textAlign: 'center' },
  tentar: { ...botao.medidas, marginTop: 12, borderColor: cores.primaria },
  tentarTexto: { ...botao.texto, color: cores.primaria },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  fabTexto: { color: cores.textoInverso, fontSize: 30, lineHeight: 34, fontWeight: '400' },
});
