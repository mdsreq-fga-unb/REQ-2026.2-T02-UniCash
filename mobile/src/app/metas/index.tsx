import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { IconePrototipo } from '@/components/IconePrototipo';
import { useSessao } from '@/features/conta/sessao';
import { cores, raio, botao } from '@/lib/theme';
import { useMetas } from '@/features/metas/useMetas';
import { type Feedback } from '@/features/metas/feedback';
import { MSG_META } from '@/features/metas/validation';
import type { Meta } from '@/features/metas/types';
import type { ProgressoMeta } from '@/features/metas/progresso';
import {
  rotuloSituacaoPrazo,
  rotuloSituacaoProgresso,
  rotuloSituacaoVigencia,
} from '@/features/metas/progresso';
import { formatarPercentual } from '@/features/metas/formato';
import { formatarBR } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import { Pressionavel } from '@/components/ui/Pressionavel';
import { Icone } from '@/components/ui/Icone';
import Animated from 'react-native-reanimated';
import { useEntradaUnica } from '@/lib/movimento';
import { BarraProgresso } from '@/components/ui/BarraProgresso';
import { AporteRapido } from '@/components/metas/AporteRapido';
import { useAvisoDesfazer, useConfirmacaoDeRetorno } from '@/components/ui/useAvisoDesfazer';
import { desfazerValorGuardado } from '@/features/metas/service';
import { sincronizarEmSegundoPlano } from '@/features/receitas/sync';
import { DicaContextual } from '@/components/onboarding/DicaContextual';

export function rotuloTipo(tipo: Meta['tipo']): string {
  return tipo === 'gasto' ? 'Gasto' : 'Investimento';
}

export function textoPrazo(prazo: string): string {
  return formatarBR(prazo);
}

function MetaItem({
  meta,
  progresso,
  onPress,
  onAporte,
  onErro,
}: {
  meta: Meta;
  progresso?: ProgressoMeta;
  onPress: () => void;
  onAporte: (centavos: number) => void;
  onErro: (mensagem: string) => void;
}) {
  const pendente = meta.sync_status === 'pendente';
  const indisponivel = !progresso || progresso.progressoIndisponivel;
  const futura = progresso?.situacaoVigencia === 'futura';

  return (
    <Pressionavel
      escala={0.98}
      onPress={onPress}
      style={estilos.item}
      accessibilityRole="button"
      accessibilityLabel={`Meta ${meta.objetivo}`}
    >
      <View style={estilos.itemTopo}>
        <IconePrototipo nome="metas" tamanho={20} />
        <Text style={estilos.itemObjetivo}>{meta.objetivo}</Text>
        {!indisponivel && <Text style={estilos.percentual}>{formatarPercentual(progresso.percentual!)}</Text>}
        <IconePrototipo nome="direita" tamanho={9} />
      </View>
      {indisponivel ? (
        <>
          <Text style={estilos.itemPrazo}>Valor-alvo: {formatarBRL(meta.valor_alvo_centavos)}</Text>
          <Text style={estilos.progressoPendente}>
            {futura
              ? `Meta ainda não iniciada${meta.inicio ? ` · início em ${formatarBR(meta.inicio)}` : ''}`
              : meta.tipo === 'investimento'
                ? 'Valor acumulado não informado'
                : 'Progresso indisponível'}
          </Text>
        </>
      ) : (
        <>
          <BarraProgresso
            percentual={progresso.percentual!}
            cor={meta.tipo === 'gasto'
              ? (progresso.percentual! >= 100 ? cores.erro : progresso.percentual! >= 80 ? cores.alerta : cores.primaria)
              : (progresso.percentual! >= 100 ? cores.sucesso : cores.primaria)}
          />
          <View style={estilos.valores}>
            <Text style={estilos.progressoTexto}>
              {meta.tipo === 'gasto' ? 'Consumo: ' : ''}
              {formatarBRL(progresso.valorRealizadoCentavos!)} de {formatarBRL(progresso.valorAlvoCentavos)}
            </Text>
            <Text style={estilos.restante}>Restam {formatarBRL(progresso.valorRestanteCentavos!)}</Text>
          </View>
        </>
      )}
      {meta.tipo === 'investimento' ? (
        <AporteRapido metaId={meta.id} objetivo={meta.objetivo} onAporte={onAporte} onErro={onErro} />
      ) : null}
      <Text style={estilos.itemPrazo}>Prazo: {textoPrazo(meta.prazo)}</Text>
      <Text style={estilos.progressoPendente}>
        {rotuloTipo(meta.tipo)}
        {!indisponivel ? ` · ${rotuloSituacaoProgresso(progresso.situacaoProgresso)} · ${rotuloSituacaoVigencia(progresso.situacaoVigencia)} · ${rotuloSituacaoPrazo(progresso.situacaoPrazo)}` : ''}
      </Text>
      <Text style={[estilos.sync, pendente ? estilos.syncPendente : estilos.syncOk]}>
        {pendente ? 'Pendente de sincronização' : 'Sincronizado'}
      </Text>
    </Pressionavel>
  );
}

/** Lista de metas (UC12). */
export default function ListaMetas() {
  const sessao = useSessao();
  return <Conteudo key={sessao.status === 'ativa' ? sessao.uid : 'local'} />;
}

function Conteudo() {
  // Itens entram em cascata só na primeira abertura da lista na sessão.
  const { entrada } = useEntradaUnica('metas');
  const { itens, progressos, carregando, erroLeitura, recarregar } = useMetas();
  const avisos = useAvisoDesfazer({ distanciaDoRodape: 88 });
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  // Confirmação de criar, editar ou excluir, com "Desfazer" quando houver; erros seguem no aviso do topo.
  const confirmacao = useConfirmacaoDeRetorno({ distanciaDoRodape: 88, aoReceberErro: setFeedback });
  const criarMeta = () => router.push('/metas/nova');
  const investimentosAtivos = itens.flatMap((meta) => {
    const progresso = progressos?.[meta.id];
    return meta.tipo === 'investimento' && progresso?.situacaoVigencia === 'em_vigor'
      ? [progresso]
      : [];
  });
  const totalGuardado = investimentosAtivos.reduce(
    (total, progresso) => total + (progresso.valorRealizadoCentavos ?? 0), 0,
  );
  const totalAlvo = investimentosAtivos.reduce((total, progresso) => total + progresso.valorAlvoCentavos, 0);
  const valoresConhecidos = investimentosAtivos.every((progresso) => progresso.valorRealizadoCentavos !== null);

  useFocusEffect(
    useCallback(() => {
      void recarregar();
    }, [recarregar]),
  );

  return (
    <SafeAreaView style={estilos.tela} edges={['top']}>
      <View style={estilos.cabecalho}>
        <Text accessibilityRole="header" style={estilos.titulo}>Metas</Text>
      </View>

      <FlatList
        data={itens}
        keyExtractor={(m) => m.id}
        contentContainerStyle={estilos.conteudo}
        renderItem={({ item, index }) => (
          <Animated.View entering={index < 12 ? entrada(index) : undefined}>
          <MetaItem
            meta={item}
            progresso={progressos?.[item.id]}
            onAporte={(centavos) => {
              void recarregar();
              avisos.mostrar(`${formatarBRL(centavos)} guardados em “${item.objetivo}”.`, () => {
                void desfazerValorGuardado(item.id, centavos)
                  .then(() => { sincronizarEmSegundoPlano(); return recarregar(); })
                  .catch(() => avisos.mostrar('Não foi possível desfazer. Edite o valor guardado na meta.'));
              });
            }}
            onErro={(mensagem) => avisos.mostrar(mensagem)}
            onPress={() =>
              router.push({ pathname: '/metas/[id]', params: { id: item.id } })
            }
          />
          </Animated.View>
        )}
        ListHeaderComponent={
          <>
            {itens.some((meta) => meta.tipo === 'investimento') ? (
              <DicaContextual chave="aporte-rapido"
                texto="Toque em +50, +100 ou +200 para guardar dinheiro na meta na hora. Errou? Use “Desfazer”." />
            ) : null}
            {feedback ? (
              <View style={[estilos.banner, feedback.tipo === 'erro' ? estilos.bannerErro : estilos.bannerOk]}>
                <Text style={estilos.bannerTexto}>
                  {feedback.tipo === 'erro' ? '!  ' : '✓  '}
                  {feedback.texto}
                </Text>
              </View>
            ) : null}
            {erroLeitura && itens.length > 0 ? (
              <View style={[estilos.banner, estilos.bannerErro]}>
                <Text style={estilos.bannerTexto}>!  Não foi possível atualizar a lista.</Text>
                <Pressable
                  onPress={() => void recarregar()}
                  style={estilos.tentarBanner}
                  accessibilityRole="button"
                  accessibilityLabel="Tentar novamente"
                >
                  <Text style={estilos.tentarBannerTexto}>Tentar novamente</Text>
                </Pressable>
              </View>
            ) : null}
            {investimentosAtivos.length > 0 && (
              <View style={estilos.resumo}>
                <Text style={estilos.progressoTexto}>
                  {investimentosAtivos.length} {investimentosAtivos.length === 1 ? 'meta de investimento ativa' : 'metas de investimento ativas'}
                </Text>
                {valoresConhecidos && (
                  <Text style={estilos.resumoValor}>
                    {formatarBRL(totalGuardado)} guardados de {formatarBRL(totalAlvo)}
                  </Text>
                )}
              </View>
            )}
          </>
        }
        ListEmptyComponent={
          carregando ? (
            <ActivityIndicator color={cores.primaria} style={{ marginTop: 32 }} />
          ) : erroLeitura ? (
            <View style={estilos.vazio}>
              <Text style={estilos.erro}>{MSG_META.falhaLeitura}</Text>
              <Pressable
                onPress={() => void recarregar()}
                style={estilos.tentar}
                accessibilityRole="button"
              >
                <Text style={estilos.tentarTexto}>Tentar novamente</Text>
              </Pressable>
            </View>
          ) : (
            <View style={estilos.vazio}>
              <View style={estilos.vazioIcone}>
                <IconePrototipo nome="metaVazia" tamanho={27} />
              </View>
              <Text style={estilos.vazioTitulo}>Nenhuma meta ainda</Text>
              <Text style={estilos.vazioTexto}>
                Crie uma meta com valor-alvo e prazo, como uma reserva de emergência, e acompanhe o progresso aqui.
              </Text>
              <Pressable onPress={criarMeta} style={estilos.criar} accessibilityRole="button">
                <IconePrototipo nome="mais" tamanho={18} style={estilos.iconeBranco} />
                <Text style={estilos.criarTexto}>Criar primeira meta</Text>
              </Pressable>
            </View>
          )
        }
      />
      {avisos.aviso}
      {/* Uma só entrada para criar: no estado vazio, "Criar primeira meta" já cumpre esse papel. */}
      {itens.length > 0 ? (
        <Pressionavel onPress={criarMeta} style={estilos.novaMeta} accessibilityRole="button" accessibilityLabel="Nova meta">
          <Icone nome="mais" tamanho={22} cor={cores.textoInverso} />
          <Text style={estilos.novaMetaTexto}>Nova meta</Text>
        </Pressionavel>
      ) : null}
      {confirmacao.aviso}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  cabecalho: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, minHeight: 50,
  },
  titulo: { fontSize: 22, lineHeight: 28, fontWeight: '600', color: cores.textoPrincipal },
  conteudo: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 96 },
  banner: { borderRadius: raio.cartao, padding: 14, marginBottom: 12 },
  bannerOk: { backgroundColor: cores.primaria },
  bannerErro: { backgroundColor: cores.erro },
  bannerTexto: { color: cores.textoInverso, fontSize: 13, fontWeight: '600' },
  resumo: { backgroundColor: cores.superficie, borderRadius: 10, padding: 12, marginBottom: 16, gap: 2 },
  resumoValor: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal },
  item: { borderWidth: 1, borderColor: cores.bordaSutil, borderRadius: raio.cartao, padding: 14, marginBottom: 16, gap: 5 },
  itemTopo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  itemObjetivo: { flex: 1, fontSize: 15, fontWeight: '600', color: cores.textoPrincipal },
  percentual: { fontSize: 14, fontWeight: '600', color: cores.textoPrincipal },
  itemPrazo: { fontSize: 12, color: cores.textoSecundario },
  sync: { fontSize: 11, fontWeight: '600' },
  syncPendente: { color: cores.erro },
  syncOk: { color: cores.sucesso },
  trilha: { height: 8, backgroundColor: cores.trilha, borderRadius: 4, overflow: 'hidden', marginVertical: 3 },
  progresso: { height: '100%', backgroundColor: cores.primaria, borderRadius: 4 },
  valores: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 8 },
  progressoTexto: { fontSize: 12, color: cores.textoSecundario },
  restante: { fontSize: 12, fontWeight: '600', color: cores.textoPrincipal },
  progressoPendente: { fontSize: 12, color: cores.textoSecundario },
  vazio: { alignItems: 'center', paddingVertical: 40, gap: 10 },
  vazioIcone: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: cores.primariaSuave, alignItems: 'center', justifyContent: 'center',
  },
  vazioTitulo: { fontSize: 17, fontWeight: '600', color: cores.textoPrincipal },
  vazioTexto: { fontSize: 14, lineHeight: 20, color: cores.textoSecundario, textAlign: 'center' },
  erro: { color: cores.erro, fontSize: 14, textAlign: 'center' },
  tentar: { ...botao.medidas, marginTop: 12,
    borderColor: cores.primaria },
  tentarTexto: { ...botao.texto, color: cores.primaria },
  tentarBanner: {
    alignSelf: 'flex-start',
    backgroundColor: cores.fundo,
    borderRadius: raio.botao,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  tentarBannerTexto: { color: cores.erro, fontWeight: '700', fontSize: 13 },
  criar: { ...botao.medidas, alignSelf: 'stretch', backgroundColor: cores.primaria, marginTop: 14,
    flexDirection: 'row', gap: 8 },
  criarTexto: { ...botao.texto, color: cores.textoInverso, textAlign: 'center', flexShrink: 1 },
  iconeBranco: { tintColor: cores.textoInverso },
  novaMeta: {
    position: 'absolute', right: 16, bottom: 16, height: 56, paddingHorizontal: 20, gap: 8, flexDirection: 'row',
    backgroundColor: cores.primaria, borderRadius: raio.pilula, alignItems: 'center', justifyContent: 'center',
    shadowColor: cores.primaria, shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 6,
  },
  novaMetaTexto: { color: cores.textoInverso, fontSize: 15, fontWeight: '600' },
});
