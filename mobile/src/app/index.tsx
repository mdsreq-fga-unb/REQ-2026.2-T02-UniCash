import { useCallback, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { IconePrototipo } from '@/components/IconePrototipo';
import { BarraProgresso } from '@/components/ui/BarraProgresso';
import { Icone, type NomeIconeSistema } from '@/components/ui/Icone';
import { Pressionavel } from '@/components/ui/Pressionavel';
import { useEntradaUnica } from '@/lib/movimento';
import { tatil } from '@/lib/tatil';
import { syncService } from '@/features/sincronizacao/service';
import { CalendarioReceitas } from '@/components/resumo/CalendarioReceitas';
import { GastosPorCategoria } from '@/components/resumo/GastosPorCategoria';
import { SituacaoConexaoResumo } from '@/components/resumo/SituacaoConexaoResumo';
import { useEstadoSincronizacao } from '@/features/sincronizacao/useEstadoSincronizacao';
import { cores, raio, botao } from '@/lib/theme';
import { lerMesDeParametros, mesAnterior, nomeMes, primeiroDiaDoMes, proximoMes } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import { MSG_FALHA_CALCULO, type ResumoMensal } from '@/features/resumo/service';
import { percentualMetaExibido } from '@/features/resumo/format';
import { formatarPercentual } from '@/features/metas/formato';
import { useResumo } from '@/features/resumo/useResumo';
import { ajustarFimDaJanela, MSG_FALHA_EVOLUCAO, type EvolucaoMensal } from '@/features/evolucao/service';
import { useEvolucao } from '@/features/evolucao/useEvolucao';
import { GraficoEvolucao } from '@/components/resumo/GraficoEvolucao';
import { IndicadoresConsumo } from '@/components/consumo/IndicadoresConsumo';
import { useConsumoMensal } from '@/features/consumo/useConsumoMensal';
import { AcaoTutorial } from '@/components/tutorial/Interface';
import { EntradaTutorial } from '@/components/tutorial/EntradaTutorial';
import { MSG_ABERTURA_TUTORIAL } from '@/features/tutorial/conteudo';
import { useOfertaTutorial } from '@/features/tutorial/useOfertaTutorial';
import { PainelSaldo } from '@/components/saldo/PainelSaldo';

import { useSessao } from '@/features/conta/sessao';
import { continuarSemContaNestaSessao } from '@/features/conta/onboarding';
import { consultarNomeDoPerfil } from '@/features/conta/perfil';
import { PrimeirosPassos } from '@/components/onboarding/PrimeirosPassos';
import { useConfirmacaoDeRetorno } from '@/components/ui/useAvisoDesfazer';
import { AporteRapido } from '@/components/metas/AporteRapido';
import { desfazerValorGuardado } from '@/features/metas/service';
import { sincronizarEmSegundoPlano } from '@/features/receitas/sync';

function mesCorrente() {
  const n = new Date();
  return { ano: n.getFullYear(), mes: n.getMonth() + 1 };
}

/** Resumo financeiro inicial (UC03, RF11, RF40). Somente leitura; calculado na base local. */
export default function Home() {
  const sessao = useSessao();
  const uid = sessao.status === 'ativa' ? sessao.uid : undefined;
  const [perfil, setPerfil] = useState<{ uid: string; nome?: string }>();

  useFocusEffect(useCallback(() => {
    if (!uid) return;
    let ativo = true;
    void consultarNomeDoPerfil(uid).then((nome) => {
      if (ativo) setPerfil({ uid, nome });
    }).catch(() => {
      // O resumo segue disponível se o perfil não puder ser carregado.
    });
    return () => { ativo = false; };
  }, [uid]));

  if (sessao.status !== 'ativa' && !continuarSemContaNestaSessao()) return <Redirect href="/conta/boas-vindas" />;
  const nome = sessao.status === 'ativa'
    ? (perfil?.uid === sessao.uid ? perfil.nome : undefined) ?? sessao.nome
    : undefined;
  return <ResumoFinanceiro key={sessao.status === 'ativa' ? sessao.uid : 'local'}
    contaAtiva={sessao.status === 'ativa'}
    nome={nome?.trim().split(/\s+/)[0]} />;
}

export function ResumoFinanceiro({ noTutorial = false, nome, contaAtiva = false }: {
  noTutorial?: boolean;
  nome?: string;
  contaAtiva?: boolean;
}) {
  const rolagem = useRef<ComponentRef<typeof ScrollView>>(null);
  // Cascata só na primeira abertura do Resumo na sessão.
  const { animar: animarEntrada, entrada } = useEntradaUnica(noTutorial ? 'resumo-tutorial' : 'resumo');
  // Ao voltar de um cadastro: "Despesa … registrada" com "Desfazer", acima dos botões de lançar.
  const confirmacao = useConfirmacaoDeRetorno({ distanciaDoRodape: 92, ativo: !noTutorial });
  const posicaoRelatorios = useRef(0);
  const { estado: sincronizacao } = useEstadoSincronizacao(!noTutorial);
  const abrirRelatorios = () => rolagem.current?.scrollTo({ y: posicaoRelatorios.current });

  // Passo 2: o mês corrente é o período padrão (RN12).
  const ofertaTutorial = useOfertaTutorial(!noTutorial);
  // UC13: "Ver resumo do mês" no detalhe do selo abre o resumo já no mês do selo.
  const params = useLocalSearchParams<{ ano?: string; mes?: string }>();
  const [periodo, setPeriodo] = useState(() => lerMesDeParametros(params.ano, params.mes) ?? mesCorrente());
  const inicio = primeiroDiaDoMes(periodo.ano, periodo.mes);
  const consumo = useConsumoMensal(inicio.slice(0, 7));
  // UC07: último mês da janela do gráfico. Começa no mês selecionado e só se desloca quando
  // o mês escolhido fica fora dos 6 exibidos (FA05).
  const [fimJanela, setFimJanela] = useState(mesCorrente);
  const { resumo, falhou, recarregar } = useResumo(periodo.ano, periodo.mes);
  const evolucao = useEvolucao(fimJanela.ano, fimJanela.mes);
  const recarregarEvolucao = evolucao.recarregar;

  // O mês selecionado é um só para o resumo (UC03) e o gráfico (UC07): seletor ou toque na barra.
  const escolherMes = useCallback((m: { ano: number; mes: number }) => {
    setPeriodo(m);
    setFimJanela((fim) => ajustarFimDaJanela(fim, m));
  }, []);
  // Só exibe valores calculados para o mês selecionado: ao trocar de mês, os do mês anterior
  // não podem aparecer sob o título novo enquanto o recálculo não termina.
  const resumoDoPeriodo = resumo && resumo.ano === periodo.ano && resumo.mes === periodo.mes ? resumo : null;

  // Passos 3 e 6, FA05: recalcula ao abrir, ao voltar de outra tela e ao trocar de mês.
  useFocusEffect(
    useCallback(() => {
      void recarregar();
    }, [recarregar]),
  );
  // UC07, FA06: o gráfico recalcula ao abrir, ao voltar de outra tela e quando a janela se desloca;
  // tocar numa barra dentro da janela só muda o mês selecionado.
  useFocusEffect(
    useCallback(() => {
      void recarregarEvolucao();
    }, [recarregarEvolucao]),
  );

  // Puxar para atualizar: com conta, sincroniza antes de recalcular; sem conta, só recalcula.
  const [atualizando, setAtualizando] = useState(false);
  async function puxarParaAtualizar() {
    setAtualizando(true);
    try {
      if (contaAtiva) await syncService.sincronizarAgora();
    } catch {
      // Sem rede: o resumo local continua valendo; o chip de status mostra a situação.
    } finally {
      await Promise.all([recarregar(), recarregarEvolucao()]);
      setAtualizando(false);
    }
  }

  if (ofertaTutorial.verificando) {
    return (
      <SafeAreaView style={estilos.tela}>
        <ActivityIndicator color={cores.primaria} accessibilityLabel="Preparando resumo" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={estilos.tela} edges={['top']}>
      <ScrollView ref={rolagem} contentContainerStyle={estilos.conteudo}
        refreshControl={noTutorial ? undefined : (
          <RefreshControl refreshing={atualizando} onRefresh={() => void puxarParaAtualizar()}
            colors={[cores.primaria]} tintColor={cores.primaria}
            title={contaAtiva ? 'Sincronizando…' : 'Atualizando…'} titleColor={cores.textoSecundario} />
        )}>
        <View style={estilos.cabecalho}>
          <Text style={estilos.titulo} accessibilityRole="header">
            {noTutorial ? 'Resumo financeiro' : nome ? `Olá, ${nome}` : 'Olá'}
          </Text>
          {noTutorial ? (
            <Pressable onPress={() => router.back()} style={estilos.ajuda} accessibilityRole="button">
              <Text style={estilos.botaoContornoTexto}>Voltar ao tutorial</Text>
            </Pressable>
          ) : sincronizacao?.status === 'sem-conexao' ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Offline. Abrir sincronização"
              onPress={() => router.push('/sincronizacao')} style={estilos.offline} hitSlop={8}>
              <IconePrototipo nome="offline" tamanho={13} />
              <Text style={estilos.offlineTexto}>Offline</Text>
            </Pressable>
          ) : contaAtiva && sincronizacao?.status === 'sincronizado' && !sincronizacao.sincronizando ? (
            <View style={estilos.sincronizado}>
              <IconePrototipo nome="confirmado" tamanho={12} />
              <Text style={estilos.offlineTexto}>Sincronizado</Text>
            </View>
          ) : null}
        </View>
        {!noTutorial ? <SituacaoConexaoResumo estado={sincronizacao} /> : null}
        {ofertaTutorial.falhou && (
          <View style={estilos.secao}>
            <Text style={estilos.erro} accessibilityRole="alert">{MSG_ABERTURA_TUTORIAL}</Text>
            <AcaoTutorial texto="Tentar novamente" onPress={ofertaTutorial.tentarNovamente} />
          </View>
        )}

        <View style={estilos.seletor}>
          <View style={estilos.rotuloMes}>
            {!noTutorial ? <Text style={estilos.mes}>Resumo de</Text> : null}
            <Text style={estilos.mes} testID="mes-selecionado">{nomeMes(periodo.ano, periodo.mes)}</Text>
          </View>
          <Pressable
            onPress={() => escolherMes(mesAnterior(periodo.ano, periodo.mes))}
            accessibilityRole="button"
            accessibilityLabel="Mês anterior"
            style={estilos.seta}
            hitSlop={8}
          >
            <Text style={estilos.setaTexto}>‹</Text>
          </Pressable>
          <Pressable
            onPress={() => escolherMes(proximoMes(periodo.ano, periodo.mes))}
            accessibilityRole="button"
            accessibilityLabel="Próximo mês"
            style={estilos.seta}
            hitSlop={8}
          >
            <Text style={estilos.setaTexto}>›</Text>
          </Pressable>
        </View>

        {resumoDoPeriodo && !falhou && (
          <PainelSaldo
            key={inicio}
            inicio={inicio}
            receitas={resumoDoPeriodo.totalReceitasCentavos}
            despesas={resumoDoPeriodo.totalDespesasCentavos}
            compacto={!noTutorial}
          />
        )}

        {/* Onboarding no uso: checklist dos três primeiros passos, até concluir ou dispensar. */}
        {!noTutorial && !falhou && resumoDoPeriodo ? <PrimeirosPassos /> : null}

        {falhou ? (
          <View style={estilos.vazio}>
            <Text style={estilos.erro}>{MSG_FALHA_CALCULO}</Text>
            <Pressable onPress={() => void recarregar()} style={estilos.botaoContorno} accessibilityRole="button">
              <Text style={estilos.botaoContornoTexto}>Tentar novamente</Text>
            </Pressable>
          </View>
        ) : !resumoDoPeriodo ? (
          <ActivityIndicator color={cores.primaria} style={{ marginTop: 32 }} testID="carregando" />
        ) : resumoDoPeriodo.semLancamentos && !noTutorial ? (
          <EstadoVazio />
        ) : noTutorial ? (
          <Conteudo resumo={resumoDoPeriodo} mostrarTotais />
        ) : null}

        {!noTutorial && !resumoDoPeriodo?.semLancamentos && (
          <Animated.View entering={entrada(1)}>
            <Atalhos onRelatorios={abrirRelatorios} />
          </Animated.View>
        )}

        {/* Guardar dinheiro em um toque, sem sair do Resumo: metas de investimento em vigor. */}
        {!noTutorial && !falhou && resumoDoPeriodo ? (
          <GuardarNasMetas
            metas={resumoDoPeriodo.metas}
            onAporte={(meta, centavos) => {
              void recarregar();
              confirmacao.mostrar(`${formatarBRL(centavos)} guardados em “${meta.titulo}”.`, () => {
                void desfazerValorGuardado(meta.id, centavos)
                  .then(() => { sincronizarEmSegundoPlano(); return recarregar(); })
                  .catch(() => confirmacao.mostrar('Não foi possível desfazer. Edite o valor guardado na meta.'));
              });
            }}
            onErro={(mensagem) => confirmacao.mostrar(mensagem)}
          />
        ) : null}

        {!noTutorial && (
          <Animated.View entering={entrada(2)}
            onLayout={(evento) => { posicaoRelatorios.current = evento.nativeEvent.layout.y; }}>
            <SecaoEvolucao
              evolucao={evolucao.evolucao}
              falhou={evolucao.falhou}
              fimJanela={fimJanela}
              selecionado={periodo}
              onSelecionar={escolherMes}
              onTentarNovamente={() => void recarregarEvolucao()}
            />
          </Animated.View>
        )}

        {!noTutorial && resumoDoPeriodo && !resumoDoPeriodo.semLancamentos && (
          <Animated.View entering={entrada(3)}>
            <GastosPorCategoria estado={consumo.estado} total={resumoDoPeriodo.totalDespesasCentavos}
              variante="pizza" onTentarNovamente={consumo.tentarNovamente} />
          </Animated.View>
        )}

        {!noTutorial && !resumoDoPeriodo?.semLancamentos && (
          <View>
            {resumoDoPeriodo && !falhou && (
              <>
                <Text style={estilos.periodoRelatorio}>Período: {nomeMes(periodo.ano, periodo.mes)}</Text>
                <GastosPorCategoria estado={consumo.estado} total={resumoDoPeriodo.totalDespesasCentavos}
                  onTentarNovamente={consumo.tentarNovamente} />
              </>
            )}
            <View style={estilos.secao}>
              <Text accessibilityRole="header" style={estilos.secaoTitulo}>Consumo por categoria</Text>
              <IndicadoresConsumo estado={consumo.estado} aoTentarNovamente={consumo.tentarNovamente} />
            </View>
            {resumoDoPeriodo && <Conteudo resumo={resumoDoPeriodo} animarEntrada={animarEntrada} />}
          </View>
        )}
      </ScrollView>
      {!noTutorial && <AcoesDeLancamento />}
      {confirmacao.aviso}
    </SafeAreaView>
  );
}

/** Cor da barra pelo significado: limite de gasto perto do fim fica em alerta, estourado em erro. */
function corDaMeta(tipo: string, pct: number) {
  if (tipo === 'gasto') return pct >= 100 ? cores.erro : pct >= 80 ? cores.alerta : cores.primaria;
  return pct >= 100 ? cores.sucesso : cores.primaria;
}

function Conteudo({ resumo, mostrarTotais, animarEntrada = false }: {
  resumo: ResumoMensal;
  mostrarTotais?: boolean;
  animarEntrada?: boolean;
}) {
  return (
    <View>
      {mostrarTotais ? (
        <View style={estilos.linha}>
          <View style={estilos.cartao}>
            <Text style={estilos.rotulo}>Receitas</Text>
            <Text style={[estilos.valor, { color: cores.receita }]} testID="total-receitas">
              {formatarBRL(resumo.totalReceitasCentavos)}
            </Text>
          </View>
          <View style={estilos.cartao}>
            <Text style={estilos.rotulo}>Despesas</Text>
            <Text style={[estilos.valor, { color: cores.despesa }]} testID="total-despesas">
              {formatarBRL(resumo.totalDespesasCentavos)}
            </Text>
          </View>
        </View>
      ) : null}

      <CalendarioReceitas
        key={`${resumo.ano}-${resumo.mes}`}
        ano={resumo.ano}
        mes={resumo.mes}
        receitasPorDia={resumo.receitasPorDia}
      />

      <View style={estilos.secao}>
        <Text accessibilityRole="header" style={estilos.secaoTitulo}>Metas do período</Text>
        {resumo.metas.length === 0 ? (
          <Text style={estilos.textoSuave}>Nenhuma meta no período.</Text>
        ) : (
          resumo.metas.map((m) => {
            const realizado = m.realizadoCentavos;
            const indisponivel = realizado === null;
            const futura = m.situacaoVigencia === 'futura';
            const pct = realizado === null ? 0 : percentualMetaExibido(realizado, m.alvoCentavos);
            const pctBarra = Math.min(100, pct);
            return (
              <View
                key={m.id}
                style={estilos.meta}
                accessibilityLabel={`${m.titulo}: ${indisponivel ? 'indisponível' : formatarPercentual(pct)}`}
              >
                <View style={estilos.metaTopo}>
                  <Text style={estilos.metaTitulo}>{m.titulo}</Text>
                  {realizado === null ? null : (
                    <Text style={estilos.textoSuave}>{formatarPercentual(pct)}</Text>
                  )}
                </View>
                <Text style={estilos.textoSuave}>
                  {m.tipo === 'gasto' ? 'Consumo mensal do limite' : 'Investimento acumulado'}
                </Text>
                {realizado === null ? (
                  <Text style={estilos.textoSuave}>
                    {futura ? 'Ainda não iniciada.' : 'Progresso indisponível.'}
                  </Text>
                ) : (
                  <>
                    <BarraProgresso percentual={pctBarra} cor={corDaMeta(m.tipo, pct)} animarEntrada={animarEntrada} />
                    <Text style={estilos.textoSuave}>
                      {formatarBRL(realizado)} de {formatarBRL(m.alvoCentavos)}
                    </Text>
                  </>
                )}
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}

/** Metas de investimento em vigor com os botões de aporte rápido (até três, as mais próximas do prazo vêm do resumo). */
function GuardarNasMetas({ metas, onAporte, onErro }: {
  metas: ResumoMensal['metas'];
  onAporte: (meta: ResumoMensal['metas'][number], centavos: number) => void;
  onErro: (mensagem: string) => void;
}) {
  const investimentos = metas
    .filter((m) => m.tipo === 'investimento' && m.situacaoVigencia === 'em_vigor')
    .slice(0, 3);
  if (investimentos.length === 0) return null;
  return (
    <View style={estilos.secao} testID="guardar-nas-metas">
      <Text accessibilityRole="header" style={estilos.secaoTitulo}>Guardar dinheiro</Text>
      {investimentos.map((m) => (
        <View key={m.id} style={estilos.guardarMeta}>
          <View style={estilos.metaTopo}>
            <Text style={estilos.metaTitulo}>{m.titulo}</Text>
            <Text style={estilos.textoSuave}>
              {formatarBRL(m.realizadoCentavos ?? 0)} de {formatarBRL(m.alvoCentavos)}
            </Text>
          </View>
          <AporteRapido metaId={m.id} objetivo={m.titulo} onAporte={(c) => onAporte(m, c)} onErro={onErro} />
        </View>
      ))}
    </View>
  );
}

/** Evolução mensal (UC07): gráfico dos 6 meses da janela, com carregamento, falha (EX01) e FA02. */
function SecaoEvolucao({
  evolucao,
  falhou,
  fimJanela,
  selecionado,
  onSelecionar,
  onTentarNovamente,
}: {
  evolucao: EvolucaoMensal | null;
  falhou: boolean;
  fimJanela: { ano: number; mes: number };
  selecionado: { ano: number; mes: number };
  onSelecionar: (m: { ano: number; mes: number }) => void;
  onTentarNovamente: () => void;
}) {
  // Só exibe a série calculada para a janela atual (não a de uma janela anterior).
  const daJanela =
    evolucao && evolucao.fimAno === fimJanela.ano && evolucao.fimMes === fimJanela.mes ? evolucao : null;
  if (daJanela?.semLancamentos) return null;

  return (
    <View style={estilos.secao} testID="secao-evolucao">
      <Text style={estilos.secaoTitulo}>Evolução mensal</Text>
      {falhou ? (
        <View style={estilos.vazio}>
          <Text style={estilos.erro}>{MSG_FALHA_EVOLUCAO}</Text>
          <Pressable
            onPress={onTentarNovamente}
            style={estilos.botaoContorno}
            accessibilityRole="button"
            accessibilityLabel="Tentar carregar a evolução mensal novamente"
          >
            <Text style={estilos.botaoContornoTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : !daJanela ? (
        <ActivityIndicator color={cores.primaria} testID="evolucao-carregando" />
      ) : (
        <GraficoEvolucao evolucao={daJanela} selecionado={selecionado} onSelecionar={onSelecionar} />
      )}
    </View>
  );
}

function abrirConquistas() {
  router.push('/conquistas');
}

/** Atalhos secundários em uma linha. Lançar fica na barra fixa do rodapé (zona do polegar). */
function Atalhos({ onRelatorios }: { onRelatorios?: () => void }) {
  return (
    <View style={estilos.atalhos}>
      <Atalho rotulo="Categorias" icone="categorias" onPress={() => router.push('/categorias')} />
      <Atalho rotulo="Conquistas" icone="conquistas" onPress={abrirConquistas} />
      {onRelatorios && <Atalho rotulo="Relatórios" icone="relatorios" onPress={onRelatorios} />}
    </View>
  );
}

function Atalho({ rotulo, icone, onPress }: { rotulo: string; icone: NomeIconeSistema; onPress: () => void }) {
  return (
    <Pressionavel accessibilityRole="button" accessibilityLabel={rotulo} onPress={onPress} style={estilos.atalho}>
      <Icone nome={icone} tamanho={18} cor={cores.textoPrincipal} />
      <Text style={estilos.atalhoTexto} numberOfLines={1}>{rotulo}</Text>
    </Pressionavel>
  );
}

/**
 * Lançar é a tarefa mais frequente: dois botões fixos acima da barra de abas, sempre à mão,
 * inclusive durante o carregamento e na falha do cálculo.
 */
function AcoesDeLancamento() {
  return (
    <View style={estilos.acoes}>
      <Pressionavel
        accessibilityRole="button"
        accessibilityLabel="Nova despesa"
        onPress={() => { tatil.leve(); router.push('/despesas/nova'); }}
        style={[estilos.acao, estilos.acaoPrincipal]}
      >
        <Icone nome="despesa" tamanho={20} cor={cores.textoInverso} />
        <Text style={estilos.acaoPrincipalTexto}>Nova despesa</Text>
      </Pressionavel>
      <Pressionavel
        accessibilityRole="button"
        accessibilityLabel="Nova receita"
        onPress={() => { tatil.leve(); router.push('/receitas/nova'); }}
        style={[estilos.acao, estilos.acaoSecundaria]}
      >
        <Icone nome="receita" tamanho={20} cor={cores.primariaPressionada} />
        <Text style={estilos.acaoSecundariaTexto}>Nova receita</Text>
      </Pressionavel>
    </View>
  );
}

/** FA02: nenhum lançamento na base → estado vazio com atalho para o tutorial (RF55). */
function EstadoVazio() {
  return (
    <>
      <Atalhos />
      <View style={estilos.vazio}>
        <Text style={estilos.vazioTitulo}>Nenhum lançamento ainda</Text>
        <Text style={estilos.vazioTexto}>
          Registre receitas e despesas para ver aqui o saldo e os totais do mês.
        </Text>
        <EntradaTutorial texto="Ver tutorial" />
      </View>
    </>
  );
}

/*
 * RNF20 (telas adaptadas a diferentes tamanhos de celular): conteúdo em ScrollView; cartões e botões
 * em linhas com `flexWrap` + `flexBasis: 140`, que viram uma coluna em telas estreitas; o nome do mês
 * encolhe (`flexShrink`) sem empurrar as setas; setas com área de toque mínima de 44×44.
 * Verificação manual: tests/MANUAL.md, roteiro do UC03.
 */
const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 24 },
  cabecalho: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  ajuda: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  titulo: { flexShrink: 1, fontSize: 22, lineHeight: 28, fontWeight: '600', color: cores.textoPrincipal },
  offline: {
    flexDirection: 'row', gap: 5, alignItems: 'center', paddingHorizontal: 8, paddingVertical: 5,
    borderWidth: 1, borderStyle: 'dashed', borderColor: cores.primaria, borderRadius: raio.pilula,
  },
  sincronizado: {
    flexDirection: 'row', gap: 6, alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5,
    borderWidth: 1, borderColor: cores.primaria, borderRadius: raio.pilula,
  },
  offlineTexto: { color: cores.textoPrincipal, fontSize: 11, fontWeight: '600' },
  seletor: { flexDirection: 'row', gap: 4, alignItems: 'center', marginBottom: 8 },
  seta: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: raio.pilula },
  setaTexto: { fontSize: 24, color: cores.primaria },
  rotuloMes: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 4 },
  mes: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal },
  periodoRelatorio: { fontSize: 12, color: cores.textoSecundario, marginBottom: 8 },
  atalhos: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  atalho: {
    flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: 14,
    borderRadius: raio.pilula, backgroundColor: cores.neutroSuave,
  },
  atalhoTexto: { color: cores.textoPrincipal, fontSize: 14, fontWeight: '600' },
  tituloGrupo: { fontSize: 17, lineHeight: 24, fontWeight: '600', color: cores.textoPrincipal, marginTop: 12, marginBottom: 12 },
  acoes: {
    flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12,
    backgroundColor: cores.fundo, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: cores.bordaSutil,
  },
  acao: {
    flex: 1, minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    borderRadius: raio.pilula,
  },
  acaoPrincipal: {
    backgroundColor: cores.primaria,
    shadowColor: cores.primaria, shadowOpacity: 0.25, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  acaoPrincipalTexto: { color: cores.textoInverso, fontSize: 15, fontWeight: '600' },
  acaoSecundaria: { backgroundColor: cores.primariaSuave },
  acaoSecundariaTexto: { color: cores.primariaPressionada, fontSize: 15, fontWeight: '600' },
  falha: { alignItems: 'stretch', paddingVertical: 24 },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 12 },
  cartao: {
    flexGrow: 1,
    flexBasis: 140,
    backgroundColor: cores.superficie,
    borderRadius: raio.cartao,
    padding: 14,
  },
  rotulo: { fontSize: 12, color: cores.textoSecundario },
  valor: { fontSize: 18, fontWeight: '800', marginTop: 2 },
  secao: { backgroundColor: cores.superficie, borderRadius: 16, padding: 16, marginBottom: 12, gap: 10 },
  secaoTitulo: { fontSize: 17, lineHeight: 24, fontWeight: '600', color: cores.textoPrincipal },
  textoSuave: { fontSize: 13, color: cores.textoSecundario },
  meta: { gap: 6 },
  guardarMeta: { gap: 8, paddingTop: 4 },
  metaTopo: { flexDirection: 'row', justifyContent: 'space-between' },
  metaTitulo: { fontSize: 14, fontWeight: '600', color: cores.textoPrincipal, flexShrink: 1 },
  dia: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: cores.bordaSutil,
  },
  diaRotulo: { fontSize: 14, color: cores.textoPrincipal },
  diaValor: { fontSize: 14, fontWeight: '700', color: cores.receita },
  botaoContorno: { ...botao.medidas, flexGrow: 1,
    flexBasis: 140,
    borderColor: cores.primaria,
    marginTop: 12 },
  botaoContornoTexto: { ...botao.texto, color: cores.primaria },
  vazio: { alignItems: 'stretch', paddingVertical: 32 },
  vazioTitulo: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal, textAlign: 'center' },
  vazioTexto: { fontSize: 14, color: cores.textoSecundario, marginTop: 6, textAlign: 'center' },
  erro: { color: cores.erro, fontSize: 14, textAlign: 'center' },
});
