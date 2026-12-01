import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator, FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { FolhaLancar } from '@/components/lancar/FolhaLancar';
import { FolhaInferior } from '@/components/ui/FolhaInferior';
import { Icone } from '@/components/ui/Icone';
import { Pressionavel } from '@/components/ui/Pressionavel';
import { LinhaDeslizavel } from '@/components/ui/LinhaDeslizavel';
import { Snackbar } from '@/components/ui/Snackbar';
import { sincronizarEmSegundoPlano } from '@/features/receitas/sync';
import { syncService } from '@/features/sincronizacao/service';
import { tatil } from '@/lib/tatil';
import { IconePrototipo } from '@/components/IconePrototipo';
import { DespesaItem } from '@/components/despesas/DespesaItem';
import { FiltroDespesas } from '@/components/despesas/FiltroDespesas';
import { ReceitaItem } from '@/components/receitas/ReceitaItem';
import { Segmentado, type OpcaoSegmento } from '@/components/receitas/Segmentado';
import { useCategoriasAtivas } from '@/features/categorias/useCategoriasAtivas';
import { nomeCategoriaPorId } from '@/features/despesas/categorias';
import { excluirDespesa, listarDespesas } from '@/features/despesas/service';
import type { Despesa } from '@/features/despesas/types';
import { lerMesDeParametros } from '@/features/receitas/dates';
import { formatarBRL, parseValor } from '@/features/receitas/money';
import { contarPendentes } from '@/features/receitas/pendencias';
import { excluirReceita, listarReceitas } from '@/features/receitas/service';
import type { Filtro, Receita } from '@/features/receitas/types';
import { intervaloDoFiltro } from '@/features/receitas/useReceitas';
import { ouvirBaseAtualizada } from '@/lib/baseAtualizada';
import { type Feedback } from '@/lib/feedback';
import { useSessao } from '@/features/conta/sessao';
import { cores, raio } from '@/lib/theme';
import Animated from 'react-native-reanimated';
import { useEntradaUnica } from '@/lib/movimento';
import { DicaContextual } from '@/components/onboarding/DicaContextual';
import { useConfirmacaoDeRetorno } from '@/components/ui/useAvisoDesfazer';

type Tipo = 'todas' | 'receita' | 'despesa';
type Movimento = { tipo: 'receita'; dado: Receita } | { tipo: 'despesa'; dado: Despesa };
type Linha = Movimento | { tipo: 'dia'; data: string; saldoCentavos: number };

const formatoDia = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });

/** "Hoje", "Ontem" ou "qua., 12 de nov." para o cabeçalho de cada dia. */
function rotuloDoDia(dataISO: string) {
  const [ano, mes, dia] = dataISO.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const diferenca = Math.round((hoje.getTime() - data.getTime()) / 86_400_000);
  if (diferenca === 0) return 'Hoje';
  if (diferenca === 1) return 'Ontem';
  const texto = formatoDia.format(data);
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Intercala um cabeçalho por dia (com o saldo do dia) entre os lançamentos já ordenados. */
function agruparPorDia(movimentos: Movimento[]): Linha[] {
  const linhas: Linha[] = [];
  for (const movimento of movimentos) {
    const ultimoDia = [...linhas].reverse().find((linha) => linha.tipo === 'dia');
    const sinal = movimento.tipo === 'receita' ? 1 : -1;
    if (ultimoDia?.tipo === 'dia' && ultimoDia.data === movimento.dado.data) {
      ultimoDia.saldoCentavos += sinal * movimento.dado.valor_centavos;
    } else {
      linhas.push({ tipo: 'dia', data: movimento.dado.data, saldoCentavos: sinal * movimento.dado.valor_centavos });
    }
    linhas.push(movimento);
  }
  return linhas;
}

const tipos: OpcaoSegmento<Tipo>[] = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'receita', rotulo: 'Receitas' },
  { valor: 'despesa', rotulo: 'Despesas' },
];

function filtroInicial(ano?: string, mes?: string): Filtro {
  const hoje = new Date();
  return { modo: 'mes', ...(lerMesDeParametros(ano, mes) ?? {
    ano: hoje.getFullYear(), mes: hoje.getMonth() + 1,
  }) };
}

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export default function Movimentacoes() {
  const sessao = useSessao();
  return <Conteudo key={sessao.status === 'ativa' ? sessao.uid : 'local'} />;
}

function Conteudo() {
  // Itens entram em cascata só na primeira abertura da lista na sessão.
  const { entrada } = useEntradaUnica('movimentacoes');
  const { ano, mes } = useLocalSearchParams<{ ano?: string; mes?: string }>();
  const [filtro, setFiltro] = useState(() => filtroInicial(ano, mes));
  const [tipo, setTipo] = useState<Tipo>('todas');
  const [categoria, setCategoria] = useState<string | null>(null);
  const [busca, setBusca] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [escolhendo, setEscolhendo] = useState(false);
  const [escolhendoCategoria, setEscolhendoCategoria] = useState(false);
  const [versao, setVersao] = useState(0);
  const [pendentes, setPendentes] = useState(0);
  const [resultado, setResultado] = useState<{
    filtro: Filtro; receitas: Receita[]; despesas: Despesa[]; erro: boolean;
  } | null>(null);
  const { itens: categorias, recarregar: recarregarCategorias } = useCategoriasAtivas();
  const atualizar = useCallback(() => setVersao((valor) => valor + 1), []);

  // Exclusão por gesto: some da lista na hora e só é gravada após 5 s, se não houver "Desfazer".
  const [ocultos, setOcultos] = useState<ReadonlySet<string>>(new Set());
  const [desfazivel, setDesfazivel] = useState<{ chave: string; texto: string } | null>(null);
  const [menu, setMenu] = useState<Movimento | null>(null);
  const exclusoesPendentes = useRef(new Map<string, { espera: ReturnType<typeof setTimeout>; gravar: () => void }>());

  useEffect(() => {
    const pendentesAgora = exclusoesPendentes.current;
    // Ao sair da tela, as exclusões ainda pendentes são gravadas na hora.
    return () => pendentesAgora.forEach(({ espera, gravar }) => { clearTimeout(espera); gravar(); });
  }, []);

  const chaveDe = (m: Movimento) => `${m.tipo}:${m.dado.id}`;

  // Puxar para atualizar: com conta, sincroniza antes de recarregar; sem conta, só recarrega a base local.
  const contaAtiva = useSessao().status === 'ativa';
  const [atualizando, setAtualizando] = useState(false);
  async function puxarParaAtualizar() {
    setAtualizando(true);
    try {
      if (contaAtiva) await syncService.sincronizarAgora();
    } catch {
      // Sem rede: a lista local continua valendo; o estado da sincronização aparece no Perfil.
    } finally {
      atualizar();
      setAtualizando(false);
    }
  }

  function abrirEdicao(m: Movimento) {
    router.push({
      pathname: m.tipo === 'receita' ? '/receitas/[id]/editar' : '/despesas/[id]/editar',
      params: { id: m.dado.id, origem: 'movimentacoes' },
    });
  }

  function abrirDetalhe(m: Movimento) {
    router.push({
      pathname: m.tipo === 'receita' ? '/receitas/[id]' : '/despesas/[id]',
      params: { id: m.dado.id, origem: 'movimentacoes' },
    });
  }

  function excluirComDesfazer(m: Movimento) {
    // Lançamentos de uma série pedem o alcance (esta, próximas, todas): o detalhe já faz isso.
    if (m.dado.recorrencia_id) {
      abrirDetalhe(m);
      return;
    }
    const chave = chaveDe(m);
    const nome = m.tipo === 'receita' ? 'Receita' : 'Despesa';
    const gravar = () => {
      exclusoesPendentes.current.delete(chave);
      void (m.tipo === 'receita' ? excluirReceita(m.dado.id) : excluirDespesa(m.dado.id))
        .then(() => {
          sincronizarEmSegundoPlano();
          atualizar();
        })
        .catch(() => {
          setOcultos((atuais) => { const novos = new Set(atuais); novos.delete(chave); return novos; });
          setFeedback({ tipo: 'erro', texto: `Não foi possível excluir a ${nome.toLowerCase()}. Tente novamente.` });
        });
      setDesfazivel((atual) => (atual?.chave === chave ? null : atual));
    };
    tatil.leve();
    setOcultos((atuais) => new Set(atuais).add(chave));
    setDesfazivel({ chave, texto: `${nome} “${m.dado.titulo}” excluída.` });
    exclusoesPendentes.current.set(chave, { espera: setTimeout(gravar, 5000), gravar });
  }

  function desfazer() {
    if (!desfazivel) return;
    const pendente = exclusoesPendentes.current.get(desfazivel.chave);
    if (pendente) clearTimeout(pendente.espera);
    exclusoesPendentes.current.delete(desfazivel.chave);
    const chave = desfazivel.chave;
    setOcultos((atuais) => { const novos = new Set(atuais); novos.delete(chave); return novos; });
    setDesfazivel(null);
  }

  function acoesDe(m: Movimento) {
    return {
      onEditar: () => abrirEdicao(m),
      onExcluir: () => excluirComDesfazer(m),
      onLongPress: () => { tatil.leve(); setMenu(m); },
    };
  }

  useEffect(() => ouvirBaseAtualizada(atualizar), [atualizar]);
  // Confirmação de cadastro com "Desfazer"; erros continuam no aviso do topo da lista.
  const confirmacao = useConfirmacaoDeRetorno({ distanciaDoRodape: 88, aoReceberErro: setFeedback });
  useFocusEffect(useCallback(() => {
    void recarregarCategorias();
    atualizar();
  }, [atualizar, recarregarCategorias]));

  useEffect(() => {
    let ativo = true;
    const { inicio, fim } = intervaloDoFiltro(filtro);
    void Promise.all([listarReceitas(inicio, fim), listarDespesas(inicio, fim)])
      .then(([receitas, despesas]) => {
        if (ativo) setResultado({ filtro, receitas: receitas.itens, despesas: despesas.itens, erro: false });
      })
      .catch(() => {
        if (ativo) setResultado({ filtro, receitas: [], despesas: [], erro: true });
      });
    void contarPendentes().then((total) => {
      if (ativo) setPendentes(total);
    }).catch(() => {
      if (ativo) setPendentes(0);
    });
    return () => { ativo = false; };
  }, [filtro, versao]);

  const dados = resultado?.filtro === filtro ? resultado : null;
  const categoriaAtiva = categorias.some((item) => item.id === categoria) ? categoria : null;
  const buscaNormalizada = normalizar(busca);
  const valorBuscado = parseValor(busca);
  function corresponde(item: Receita | Despesa) {
    return normalizar(item.titulo).includes(buscaNormalizada)
      || normalizar(item.descricao ?? '').includes(buscaNormalizada)
      || (valorBuscado.ok && item.valor_centavos === valorBuscado.centavos);
  }

  const receitas = categoriaAtiva ? [] : (dados?.receitas ?? []).filter(corresponde);
  const despesas = (dados?.despesas ?? []).filter((item) =>
    (!categoriaAtiva || item.categoria_id === categoriaAtiva) && corresponde(item));
  const movimentos: Movimento[] = [];
  if (tipo !== 'despesa') receitas.forEach((dado) => movimentos.push({ tipo: 'receita', dado }));
  if (tipo !== 'receita') despesas.forEach((dado) => movimentos.push({ tipo: 'despesa', dado }));
  movimentos.sort((a, b) => b.dado.data.localeCompare(a.dado.data)
    || b.dado.criado_em.localeCompare(a.dado.criado_em));
  const linhas = agruparPorDia(movimentos.filter((m) => !ocultos.has(chaveDe(m))));
  const nomeCategoriaAtiva = categorias.find((item) => item.id === categoriaAtiva)?.nome;

  function novaDespesa() {
    router.push({ pathname: '/despesas/nova', params: { origem: 'movimentacoes' } });
  }

  function novoLancamento() {
    if (tipo === 'receita') router.push({ pathname: '/receitas/nova', params: { origem: 'movimentacoes' } });
    else novaDespesa();
  }

  return (
    <SafeAreaView edges={['top']} style={estilos.tela}>
      <View style={estilos.cabecalho}>
        <Text accessibilityRole="header" style={estilos.titulo}>Movimentações</Text>
        {pendentes > 0 && (
          <Pressable accessibilityRole="button" accessibilityLabel={`${pendentes} ${pendentes === 1 ? 'alteração pendente' : 'alterações pendentes'}. Abrir sincronização`}
            onPress={() => router.push('/sincronizacao')} style={estilos.pendentes} hitSlop={8}>
            <Text style={estilos.pendentesTexto}>{pendentes} {pendentes === 1 ? 'pendente' : 'pendentes'}</Text>
          </Pressable>
        )}
      </View>
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={linhas}
        refreshControl={(
          <RefreshControl refreshing={atualizando} onRefresh={() => void puxarParaAtualizar()}
            colors={[cores.primaria]} tintColor={cores.primaria}
            title={contaAtiva ? 'Sincronizando…' : 'Atualizando…'} titleColor={cores.textoSecundario} />
        )}
        keyExtractor={(linha) => linha.tipo === 'dia' ? `dia:${linha.data}` : `${linha.tipo}:${linha.dado.id}`}
        contentContainerStyle={estilos.conteudo}
        renderItem={({ item, index }) => item.tipo === 'dia' ? (
          <View style={estilos.dia} accessibilityRole="header">
            <Text style={estilos.diaRotulo}>{rotuloDoDia(item.data)}</Text>
            <Text style={[estilos.diaSaldo, item.saldoCentavos < 0 ? estilos.erro : estilos.receita]}>
              {item.saldoCentavos < 0 ? '−' : '+'} {formatarBRL(Math.abs(item.saldoCentavos))}
            </Text>
          </View>
        ) : (
          <Animated.View entering={index < 12 ? entrada(index) : undefined}>
            <LinhaDeslizavel onEditar={() => abrirEdicao(item)} onExcluir={() => excluirComDesfazer(item)}>
              {item.tipo === 'receita' ? (
                <ReceitaItem compacto receita={item.dado} acoes={acoesDe(item)} onPress={() => abrirDetalhe(item)} />
              ) : (
                <DespesaItem
                  compacto
                  despesa={item.dado}
                  categoriaNome={nomeCategoriaPorId(item.dado.categoria_id, categorias)}
                  acoes={acoesDe(item)}
                  onPress={() => abrirDetalhe(item)}
                />
              )}
            </LinhaDeslizavel>
          </Animated.View>
        )}
        ListHeaderComponent={
          <View style={estilos.filtros}>
            {linhas.length > 0 ? (
              <DicaContextual chave="deslizar-lancamento"
                texto="Deslize um lançamento para a esquerda para excluir, ou para a direita para editar. Toque e segure para ver as opções." />
            ) : null}
            {feedback && (
              <Text accessibilityRole="alert" style={[
                estilos.aviso, feedback.tipo === 'erro' && estilos.erro,
              ]}>{feedback.texto}</Text>
            )}
            <View style={estilos.busca}>
              <IconePrototipo nome="busca" tamanho={14} />
              <TextInput
                accessibilityLabel="Buscar por descrição ou valor"
                placeholder="Buscar por descrição ou valor"
                placeholderTextColor={cores.textoTerciario}
                value={busca}
                onChangeText={setBusca}
                style={estilos.buscaEntrada}
              />
            </View>
            <View style={estilos.periodoECategorias}>
              <FiltroDespesas filtro={filtro} onChange={setFiltro} titulo="Filtrar movimentações" />
              {tipo !== 'receita' && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Categoria: ${nomeCategoriaAtiva ?? 'todas'}. Alterar filtro`}
                  onPress={() => setEscolhendoCategoria(true)}
                  style={[estilos.chip, categoriaAtiva !== null && estilos.chipAtivo]}
                >
                  <Text style={[estilos.chipTexto, categoriaAtiva !== null && estilos.chipTextoAtivo]} numberOfLines={1}>
                    {nomeCategoriaAtiva ?? 'Todas as categorias'}
                  </Text>
                  <Icone nome="abrir" tamanho={16} cor={categoriaAtiva !== null ? cores.textoInverso : cores.textoSecundario} />
                </Pressable>
              )}
            </View>
            <Segmentado variante="compacto" opcoes={tipos} valor={tipo} onChange={(novo) => {
              if (novo === 'receita') setCategoria(null);
              setTipo(novo);
            }} />
            {dados && !dados.erro && (
              <View style={estilos.totais}>
                <View style={estilos.total}>
                  <Text style={estilos.totalRotulo}>Receitas</Text>
                  <Text style={[estilos.totalValor, estilos.receita]}>
                    + {formatarBRL(receitas.reduce((total, item) => total + item.valor_centavos, 0))}
                  </Text>
                </View>
                <View style={estilos.total}>
                  <Text style={estilos.totalRotulo}>Despesas</Text>
                  <Text style={[estilos.totalValor, estilos.erro]}>
                    − {formatarBRL(despesas.reduce((total, item) => total + item.valor_centavos, 0))}
                  </Text>
                </View>
              </View>
            )}
          </View>
        }
        ListEmptyComponent={!dados ? (
          <ActivityIndicator color={cores.primaria} accessibilityLabel="Carregando movimentações" />
        ) : dados.erro ? (
          <View style={estilos.vazio}>
            <Text accessibilityRole="alert" style={estilos.erro}>Não foi possível carregar as movimentações.</Text>
            <Pressable accessibilityRole="button" onPress={atualizar}>
              <Text style={estilos.link}>Tentar novamente</Text>
            </Pressable>
          </View>
        ) : (
          <View style={estilos.vazio}>
            <View style={estilos.vazioIcone}>
              <IconePrototipo nome="buscaVazia" tamanho={24} />
            </View>
            <Text style={estilos.vazioTitulo}>Nenhum lançamento encontrado</Text>
            <Text style={estilos.vazioTexto}>Ajuste os filtros ou registre um novo lançamento.</Text>
            <Pressable accessibilityRole="button" style={estilos.limpar} onPress={() => {
              setFiltro(filtroInicial(ano, mes));
              setCategoria(null);
              setTipo('todas');
              setBusca('');
            }}><Text style={estilos.link}>Limpar filtros</Text></Pressable>
            <Pressable accessibilityRole="button" onPress={novoLancamento} style={estilos.registrar}>
              <IconePrototipo nome="mais" tamanho={18} style={estilos.iconeBranco} />
              <Text style={estilos.registrarTexto}>{tipo === 'receita' ? 'Registrar receita' : 'Registrar despesa'}</Text>
            </Pressable>
          </View>
        )}
      />
      <Pressionavel
        accessibilityRole="button" accessibilityLabel="Novo lançamento"
        onPress={() => { tatil.leve(); setEscolhendo(true); }} style={estilos.adicionar}
      >
        <Icone nome="mais" tamanho={22} cor={cores.textoInverso} />
        <Text style={estilos.adicionarTexto}>Lançar</Text>
      </Pressionavel>
      <FolhaInferior visivel={menu !== null} titulo={menu?.dado.titulo ?? ''} onFechar={() => setMenu(null)}>
        {menu ? (
          <>
            <Pressable accessibilityRole="button" style={estilos.opcaoCategoria}
              onPress={() => { const alvo = menu; setMenu(null); abrirEdicao(alvo); }}>
              <Text style={estilos.opcaoCategoriaTexto}>Editar</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={estilos.opcaoCategoria}
              onPress={() => { const alvo = menu; setMenu(null); excluirComDesfazer(alvo); }}>
              <Text style={[estilos.opcaoCategoriaTexto, estilos.erro]}>Excluir</Text>
            </Pressable>
          </>
        ) : null}
      </FolhaInferior>
      {confirmacao.aviso}
      {desfazivel ? (
        <Snackbar texto={desfazivel.texto} acao="Desfazer" onAcao={desfazer} distanciaDoRodape={88} />
      ) : null}
      <FolhaInferior visivel={escolhendoCategoria} titulo="Filtrar por categoria" rotuloFechar="Fechar"
        onFechar={() => setEscolhendoCategoria(false)}>
        <ScrollView style={estilos.listaCategorias} keyboardShouldPersistTaps="handled">
          {[{ id: null, nome: 'Todas as categorias' }, ...categorias].map(({ id, nome }) => {
            const selecionada = categoriaAtiva === id;
            return (
              <Pressable
                key={id ?? 'todas'}
                accessibilityRole="radio"
                accessibilityState={{ selected: selecionada, checked: selecionada }}
                onPress={() => { setCategoria(id); setEscolhendoCategoria(false); }}
                style={[estilos.opcaoCategoria, selecionada && estilos.opcaoCategoriaAtiva]}
              >
                <Text style={[estilos.opcaoCategoriaTexto, selecionada && estilos.opcaoCategoriaTextoAtivo]}>{nome}</Text>
                {selecionada ? <Icone nome="marcado" tamanho={20} cor={cores.primaria} /> : null}
              </Pressable>
            );
          })}
        </ScrollView>
      </FolhaInferior>
      <FolhaLancar
        visivel={escolhendo}
        onFechar={() => setEscolhendo(false)}
        onEscolher={(escolha) => {
          setEscolhendo(false);
          router.push({ pathname: escolha === 'receita' ? '/receitas/nova' : '/despesas/nova', params: { origem: 'movimentacoes' } });
        }}
      />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  cabecalho: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, gap: 8,
  },
  titulo: { fontSize: 22, lineHeight: 28, fontWeight: '600', color: cores.textoPrincipal },
  conteudo: { paddingHorizontal: 16, paddingBottom: 96 },
  filtros: { gap: 16, marginBottom: 16, paddingTop: 8 },
  busca: {
    flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: cores.bordaControle,
    borderRadius: raio.campo, minHeight: 42, paddingHorizontal: 12,
  },
  buscaEntrada: { flex: 1, color: cores.textoPrincipal, fontSize: 14, paddingVertical: 8 },
  periodoECategorias: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexShrink: 1, minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: 4,
    borderWidth: 1, borderColor: cores.bordaControle, borderRadius: raio.pilula, paddingHorizontal: 14,
  },
  pendentes: {
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: raio.pilula,
    backgroundColor: cores.alertaSuave, borderWidth: 1, borderStyle: 'dashed', borderColor: cores.alerta,
  },
  pendentesTexto: { color: cores.alerta, fontSize: 12, fontWeight: '600' },
  dia: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline',
    paddingTop: 16, paddingBottom: 4,
  },
  diaRotulo: { fontSize: 13, fontWeight: '600', color: cores.textoSecundario },
  diaSaldo: { fontSize: 13, fontWeight: '600' },
  listaCategorias: { flexGrow: 0 },
  opcaoCategoria: {
    minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 12, borderRadius: 12,
  },
  opcaoCategoriaAtiva: { backgroundColor: cores.primariaSuave },
  opcaoCategoriaTexto: { fontSize: 15, color: cores.textoPrincipal },
  opcaoCategoriaTextoAtivo: { fontWeight: '600', color: cores.primariaPressionada },
  chipAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  chipTexto: { color: cores.textoPrincipal, fontSize: 12, fontWeight: '600' },
  chipTextoAtivo: { color: cores.textoInverso },
  totais: { flexDirection: 'row', gap: 10 },
  total: { flex: 1, backgroundColor: cores.superficie, borderRadius: 8, padding: 10 },
  totalRotulo: { color: cores.textoSecundario, fontSize: 12 },
  totalValor: { fontSize: 15, fontWeight: '600' },
  receita: { color: cores.sucesso },
  erro: { color: cores.erro },
  link: { color: cores.primaria, fontWeight: '600' },
  aviso: { color: cores.textoPrincipal, backgroundColor: cores.infoSuave, padding: 10, borderRadius: raio.campo },
  vazioIcone: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: cores.primariaSuave, alignItems: 'center', justifyContent: 'center',
  },
  vazioTitulo: { color: cores.textoPrincipal, fontSize: 17, fontWeight: '600', textAlign: 'center' },
  vazioTexto: { color: cores.textoSecundario, fontSize: 14, textAlign: 'center' },
  limpar: {
    alignSelf: 'stretch', marginHorizontal: 24, minHeight: 46, borderWidth: 1, borderColor: cores.bordaControle,
    borderRadius: 8, alignItems: 'center', justifyContent: 'center',
  },
  registrar: {
    flexDirection: 'row', gap: 8, alignSelf: 'stretch', marginHorizontal: 24, minHeight: 44,
    borderRadius: 8, backgroundColor: cores.primaria, alignItems: 'center', justifyContent: 'center',
  },
  registrarTexto: { color: cores.textoInverso, fontSize: 15, fontWeight: '600' },
  vazio: { alignItems: 'center', gap: 16, paddingVertical: 24 },
  adicionar: {
    position: 'absolute', right: 16, bottom: 16, height: 56, paddingHorizontal: 20, gap: 8, flexDirection: 'row',
    backgroundColor: cores.primaria, borderRadius: raio.pilula, alignItems: 'center', justifyContent: 'center',
    shadowColor: cores.primaria, shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 6,
  },
  adicionarTexto: { color: cores.textoInverso, fontSize: 15, fontWeight: '600' },
  iconeBranco: { tintColor: cores.textoInverso },
});
