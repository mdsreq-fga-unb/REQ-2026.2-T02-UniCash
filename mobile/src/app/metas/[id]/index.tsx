import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { IconePrototipo } from '@/components/IconePrototipo';
import { cores, raio } from '@/lib/theme';
import { CampoDinheiro } from '@/components/receitas/CampoDinheiro';
import { OpcoesModal } from '@/components/receitas/OpcoesModal';
import { useMeta, type ReferenciaMes } from '@/features/metas/useMetas';
import { adicionarValorGuardado, excluirMeta } from '@/features/metas/service';
import { EntradaMetaInvalida, MSG_META } from '@/features/metas/validation';
import { META_EXCLUIDA, setFeedback } from '@/features/metas/feedback';
import { formatarPercentual, rotuloSync, rotuloTipoMeta } from '@/features/metas/formato';
import {
  rotuloSituacaoPrazo,
  rotuloSituacaoProgresso,
  rotuloSituacaoVigencia,
  situacaoDoPrazo,
} from '@/features/metas/progresso';
import {
  periodoAnterior,
  periodoAtualDaMeta,
  periodoDoMes,
  periodoSeguinte,
  rotuloPeriodo,
  situacaoDaVigencia,
} from '@/features/metas/periodo';
import { formatarBR, formatarDataHora, hojeISO } from '@/features/receitas/dates';
import { formatarBRL, parseValor } from '@/features/receitas/money';
import { sincronizarEmSegundoPlano } from '@/features/receitas/sync';

export default function DetalheMeta() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [mes, setMes] = useState<ReferenciaMes | null>(null);
  const { meta, progresso, carregando, erroLeitura, recarregar } = useMeta(
    id,
    undefined,
    mes,
  );
  const [confirmando, setConfirmando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const emOperacao = useRef(false);
  const [adicionandoValor, setAdicionandoValor] = useState(false);
  const [novoValor, setNovoValor] = useState('');
  const [salvandoValor, setSalvandoValor] = useState(false);
  const [erroValor, setErroValor] = useState<string | undefined>();

  async function salvarValorGuardado() {
    if (emOperacao.current) return;
    const valor = parseValor(novoValor);
    if (!valor.ok) {
      setErroValor(valor.erro === 'limite' ? MSG_META.valorAcumuladoLimite
        : 'Informe um valor maior que zero, com até duas casas decimais.');
      return;
    }
    emOperacao.current = true;
    setSalvandoValor(true);
    setErroValor(undefined);
    try {
      await adicionarValorGuardado(id, valor.centavos);
    } catch (erro) {
      setErroValor(erro instanceof EntradaMetaInvalida
        ? erro.message : MSG_META.falhaSalvar);
      return;
    } finally {
      emOperacao.current = false;
      setSalvandoValor(false);
    }
    setAdicionandoValor(false);
    setNovoValor('');
    sincronizarEmSegundoPlano();
    void recarregar();
  }


  useFocusEffect(
    useCallback(() => {
      void recarregar();
    }, [recarregar]),
  );

  useEffect(() => {
    if (!carregando && !erroLeitura && !meta) {
      setFeedback({ tipo: 'erro', texto: MSG_META.indisponivel });
      router.replace('/metas');
    }
  }, [carregando, erroLeitura, meta]);

  async function confirmarExclusao() {
    if (emOperacao.current) return;
    emOperacao.current = true;
    setConfirmando(false);
    setExcluindo(true);
    setErroGeral(null);
    try {
      await excluirMeta(id);
      sincronizarEmSegundoPlano();
      setFeedback(META_EXCLUIDA);
      router.dismissTo('/metas');
    } catch {
      setErroGeral(MSG_META.falhaExcluir);
      emOperacao.current = false;
      setExcluindo(false);
    }
  }

  if (!meta) {
    if (carregando || !erroLeitura) {
      return (
        <View style={estilos.centro}>
          <ActivityIndicator color={cores.primaria} />
        </View>
      );
    }
    return (
      <SafeAreaView style={estilos.centro} edges={['top', 'bottom']}>
        <Text style={estilos.erro}>{MSG_META.falhaLeitura}</Text>
        <Pressable onPress={() => void recarregar()} style={estilos.tentar} accessibilityRole="button">
          <Text style={estilos.tentarTexto}>Tentar novamente</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const pendente = meta.sync_status === 'pendente';
  const semCategoria = meta.tipo === 'gasto' && !meta.categoria_id;
  const categoriaExcluida = meta.categoria_excluida_em != null;
  const categoriaIndisponivel =
    meta.tipo === 'gasto' &&
    (semCategoria || categoriaExcluida || !meta.categoria_nome);
  const indisponivel = !progresso || progresso.progressoIndisponivel;
  const situacaoPrazo =
    progresso?.situacaoPrazo ?? situacaoDoPrazo(meta.prazo, hojeISO());
  const situacaoVigencia =
    progresso?.situacaoVigencia ??
    situacaoDaVigencia(meta.inicio, meta.prazo, hojeISO());
  const futura = situacaoVigencia === 'futura';
  const periodo = progresso?.periodo ?? (meta.tipo === 'gasto' ? periodoAtualDaMeta(meta) : null);
  const anterior = periodo ? periodoAnterior(periodo) : null;
  const seguinte = periodo ? periodoSeguinte(periodo) : null;
  const temAnterior = !!(periodo && anterior && periodoDoMes(meta, anterior.ano, anterior.mes));
  const temSeguinte = !!(periodo && seguinte && periodoDoMes(meta, seguinte.ano, seguinte.mes));

  function irParaPeriodo(destino: { ano: number; mes: number } | null) {
    if (!destino) return;
    setMes(destino);
  }

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.cabecalho}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Voltar" style={estilos.voltar}>
            <IconePrototipo nome="voltar" tamanho={14} />
          </Pressable>
          <Text accessibilityRole="header" style={estilos.titulo}>{meta.objetivo}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Editar meta"
            onPress={() => router.push({ pathname: '/metas/[id]/editar', params: { id } })}
            style={estilos.voltar}>
            <IconePrototipo nome="editar" tamanho={16} />
          </Pressable>
        </View>

        {!indisponivel && !futura && (
          <View style={estilos.cartaoProgresso}>
            <Text style={estilos.textoClaro}>Progresso</Text>
            <Text style={estilos.percentual}>{formatarPercentual(progresso.percentual!)}</Text>
            <View style={estilos.barra}>
              <View style={[estilos.barraCheia, { width: `${Math.min(100, progresso.percentual!)}%` }]} />
            </View>
            <Text style={estilos.textoClaro}>
              {formatarBRL(progresso.valorRealizadoCentavos!)} de {formatarBRL(progresso.valorAlvoCentavos)}
            </Text>
          </View>
        )}

        <View style={estilos.secao}>
          <LinhaMeta rotulo="Tipo" valor={rotuloTipoMeta(meta.tipo)} />
          <LinhaMeta rotulo={meta.tipo === 'gasto' ? 'Limite mensal' : 'Valor-alvo'}
            valor={formatarBRL(meta.valor_alvo_centavos)} />
          <LinhaMeta rotulo="Prazo" valor={formatarBR(meta.prazo)} />
          <LinhaMeta rotulo="Início" valor={meta.inicio ? formatarBR(meta.inicio) : 'não disponível'} />
          <Text style={[estilos.sync, pendente ? estilos.syncPendente : estilos.syncOk]}>
            {rotuloSync(meta.sync_status)}
          </Text>
        </View>

        {meta.tipo === 'gasto' ? (
          <View style={estilos.secao}>
            <Text style={estilos.secaoTitulo}>Categoria</Text>
            <Text style={estilos.textoSuave}>
              {meta.categoria_nome
                ? meta.categoria_nome
                : semCategoria
                  ? 'Não vinculada'
                  : 'Categoria indisponível'}
            </Text>
            {categoriaIndisponivel ? (
              <Text style={estilos.aviso}>{MSG_META.categoriaRemovida}</Text>
            ) : null}
          </View>
        ) : null}

        {periodo ? (
          <View style={estilos.navegacaoPeriodo}>
            <Pressable
              onPress={() => irParaPeriodo(anterior)}
              disabled={!temAnterior}
              accessibilityLabel="Mês anterior"
              style={[estilos.seta, !temAnterior && estilos.setaInativa]}
            >
              <Text style={estilos.setaTexto}>‹</Text>
            </Pressable>
            <Text style={estilos.periodoTexto}>{rotuloPeriodo(periodo)}</Text>
            <Pressable
              onPress={() => irParaPeriodo(seguinte)}
              disabled={!temSeguinte}
              accessibilityLabel="Próximo mês"
              style={[estilos.seta, !temSeguinte && estilos.setaInativa]}
            >
              <Text style={estilos.setaTexto}>›</Text>
            </Pressable>
          </View>
        ) : null}

        <View style={estilos.secao}>
          <Text style={estilos.secaoTitulo}>Progresso</Text>
          {futura ? (
            <>
              <Text style={estilos.textoSuave}>Meta ainda não iniciada.</Text>
              <Text style={estilos.textoSuave}>
                Início: {meta.inicio ? formatarBR(meta.inicio) : 'não disponível'}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação da vigência: {rotuloSituacaoVigencia(situacaoVigencia)}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação do progresso: {rotuloSituacaoProgresso('indisponivel')}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação do prazo: {rotuloSituacaoPrazo(situacaoPrazo)}
              </Text>
            </>
          ) : indisponivel ? (
            <>
              <Text style={estilos.textoSuave}>
                {meta.tipo === 'investimento'
                  ? MSG_META.valorNaoInformado
                  : categoriaIndisponivel
                    ? MSG_META.categoriaRemovida
                    : 'Progresso indisponível para o período.'}
              </Text>
              <Text style={estilos.textoSuave}>Valor realizado: indisponível</Text>
              <Text style={estilos.textoSuave}>Valor restante: indisponível</Text>
              <Text style={estilos.textoSuave}>Percentual: indisponível</Text>
              <Text style={estilos.textoSuave}>
                Situação do progresso: {rotuloSituacaoProgresso('indisponivel')}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação da vigência: {rotuloSituacaoVigencia(situacaoVigencia)}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação do prazo: {rotuloSituacaoPrazo(situacaoPrazo)}
              </Text>
            </>
          ) : (
            <>
              <Text style={estilos.textoSuave}>
                Valor realizado: {formatarBRL(progresso.valorRealizadoCentavos!)}
              </Text>
              <Text style={estilos.textoSuave}>
                Valor restante: {formatarBRL(progresso.valorRestanteCentavos!)}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação do progresso: {rotuloSituacaoProgresso(progresso.situacaoProgresso)}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação da vigência: {rotuloSituacaoVigencia(progresso.situacaoVigencia)}
              </Text>
              <Text style={estilos.textoSuave}>
                Situação do prazo: {rotuloSituacaoPrazo(progresso.situacaoPrazo)}
              </Text>
              {meta.tipo === 'investimento' ? (
                <>
                  <Text style={estilos.aviso}>Valor informado pelo usuário.</Text>
                  <Text style={estilos.textoSuave}>
                    Atualizado em:{' '}
                    {meta.valor_acumulado_atualizado_em
                      ? formatarDataHora(meta.valor_acumulado_atualizado_em)
                      : 'não informado'}
                  </Text>
                </>
              ) : null}
              {periodo ? (
                <Text style={estilos.textoSuave}>
                  Período: {formatarBR(periodo.inicio)} a {formatarBR(periodo.fim)}
                </Text>
              ) : null}
            </>
          )}
        </View>

        {meta.tipo === 'investimento' && (
          adicionandoValor ? (
            <View style={estilos.secao}>
              <Text style={estilos.secaoTitulo}>Adicionar valor guardado</Text>
              <Text style={estilos.textoSuave}>Informe apenas o novo valor. Ele será somado ao total da meta.</Text>
              <CampoDinheiro rotulo="Novo valor guardado" prefixo="R$"
                value={novoValor} onChangeText={setNovoValor} erro={erroValor} editable={!salvandoValor} />
              <Pressable accessibilityRole="button" disabled={salvandoValor}
                onPress={() => void salvarValorGuardado()} style={estilos.botao}>
                <Text style={estilos.botaoTexto}>{salvandoValor ? 'Salvando…' : 'Adicionar à meta'}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" disabled={salvandoValor} style={estilos.excluir}
                onPress={() => {
                  setAdicionandoValor(false);
                  setErroValor(undefined);
                  setNovoValor('');
                }}>
                <Text style={estilos.excluirTexto}>Cancelar</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable accessibilityRole="button" onPress={() => setAdicionandoValor(true)} style={estilos.botao}>
              <Text style={estilos.botaoTexto}>Adicionar valor guardado</Text>
            </Pressable>
          )
        )}

        {erroGeral ? (
          <Text style={estilos.erro} accessibilityRole="alert">
            {erroGeral}
          </Text>
        ) : null}

        <Pressable
          onPress={() => router.push({ pathname: '/metas/[id]/editar', params: { id } })}
          style={estilos.botao}
          accessibilityRole="button"
        >
          <IconePrototipo nome="editarAcao" tamanho={14} />
          <Text style={estilos.botaoTexto}>
            {categoriaIndisponivel ? 'Corrigir categoria' : 'Editar meta'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setConfirmando(true)}
          disabled={excluindo || salvandoValor}
          style={estilos.excluir}
          accessibilityRole="button"
        >
          <IconePrototipo nome="excluir" tamanho={14} />
          <Text style={estilos.excluirTexto}>
            {excluindo ? 'Excluindo…' : 'Excluir meta'}
          </Text>
        </Pressable>
      </ScrollView>

      <OpcoesModal
        visivel={confirmando}
        titulo="Excluir meta?"
        mensagem={MSG_META.exclusaoMantemLancamentos}
        opcoes={[{ rotulo: 'Excluir', destrutiva: true, onPress: () => void confirmarExclusao() }]}
        onCancelar={() => setConfirmando(false)}
      />
    </SafeAreaView>
  );
}

function LinhaMeta({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={estilos.linhaMeta}>
      <Text style={estilos.textoClaro}>{rotulo}</Text>
      <Text style={estilos.valorMeta}>{valor}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: cores.fundo,
    padding: 24,
  },
  conteudo: { paddingHorizontal: 16, paddingBottom: 32 },
  cabecalho: { flexDirection: 'row', alignItems: 'center', minHeight: 58, gap: 10 },
  voltar: { width: 28, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  titulo: { flex: 1, fontSize: 18, fontWeight: '600', color: cores.textoPrincipal },
  cartaoProgresso: {
    borderWidth: 1, borderColor: cores.bordaSutil, borderRadius: raio.cartao,
    padding: 14, alignItems: 'center', marginBottom: 16, gap: 8,
  },
  linhaMeta: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10,
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: cores.bordaSutil,
  },
  valorMeta: { flexShrink: 1, fontSize: 14, fontWeight: '600', color: cores.textoPrincipal, textAlign: 'right' },
  textoSuave: { fontSize: 13, color: cores.textoSecundario, marginTop: 4 },
  textoClaro: { fontSize: 13, color: cores.textoSecundario },
  sync: { fontSize: 12, fontWeight: '600', marginTop: 8 },
  syncPendente: { color: cores.erro },
  syncOk: { color: cores.sucesso },
  secao: {
    borderWidth: 1,
    borderColor: cores.bordaSutil,
    borderRadius: raio.cartao,
    padding: 14,
    marginBottom: 14,
    gap: 4,
  },
  secaoTitulo: { fontSize: 15, fontWeight: '700', color: cores.textoPrincipal, marginBottom: 4 },
  percentual: { fontSize: 36, fontWeight: '700', color: cores.textoPrincipal },
  barra: {
    alignSelf: 'stretch',
    height: 12,
    borderRadius: raio.pilula,
    backgroundColor: cores.trilha,
    overflow: 'hidden',
  },
  barraCheia: { height: 12, backgroundColor: cores.primaria, borderRadius: raio.pilula },
  aviso: { fontSize: 12, color: cores.textoSecundario, marginTop: 6, lineHeight: 17 },
  navegacaoPeriodo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  seta: { paddingHorizontal: 14, paddingVertical: 6 },
  setaInativa: { opacity: 0.25 },
  setaTexto: { fontSize: 28, color: cores.primaria, fontWeight: '700', lineHeight: 30 },
  periodoTexto: { fontSize: 15, fontWeight: '700', color: cores.textoPrincipal },
  botao: {
    backgroundColor: cores.primaria,
    borderRadius: 8, minHeight: 44, flexDirection: 'row', gap: 8,
    alignItems: 'center', justifyContent: 'center', marginTop: 4,
  },
  botaoTexto: { color: cores.textoInverso, fontWeight: '700', fontSize: 15 },
  excluir: {
    flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', minHeight: 46,
    borderWidth: 1.5, borderColor: cores.secundaria, borderRadius: 8, marginTop: 16,
  },
  excluirTexto: { color: cores.textoPrincipal, fontWeight: '600', fontSize: 15 },
  erro: { color: cores.erro, fontSize: 14, textAlign: 'center', marginVertical: 8 },
  tentar: {
    marginTop: 12,
    borderWidth: 1.5,
    borderColor: cores.primaria,
    borderRadius: raio.botao,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  tentarTexto: { color: cores.primaria, fontWeight: '700' },
});
