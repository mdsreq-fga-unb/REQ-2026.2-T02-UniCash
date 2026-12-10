import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { IconePrototipo, type NomeIcone } from '@/components/IconePrototipo';
import { ItemInterruptor } from '@/components/perfil/ItemInterruptor';
import { Aviso } from '@/components/conta/Aviso';
import { Botao } from '@/components/conta/Botao';
import { DialogoConta } from '@/components/conta/DialogoConta';
import { apagarBancoSemConta } from '@/db/database';
import { semearCategoriasPadrao } from '@/features/categorias/service';
import { avisarBaseAtualizada } from '@/lib/baseAtualizada';
import { SecaoNotificacoes } from '@/components/perfil/SecaoNotificacoes';
import { EntradaTutorial } from '@/components/tutorial/EntradaTutorial';
import { useSessao } from '@/features/conta/sessao';
import { mensagensSincronizacao } from '@/features/sincronizacao/contrato';
import { alterarSincronizacaoAutomatica, syncService } from '@/features/sincronizacao/service';
import { useEstadoSincronizacao } from '@/features/sincronizacao/useEstadoSincronizacao';
import { cores, raio, botao } from '@/lib/theme';
import { SecaoDesenvolvimento } from '@/components/dev/SecaoDesenvolvimento';

const dataHora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

export default function Perfil() {
  const sessao = useSessao();
  const ocupado = useRef(false);
  const [confirmando, setConfirmando] = useState(false);
  const [apagando, setApagando] = useState(false);
  const [erro, setErro] = useState('');
  const [versaoLocal, setVersaoLocal] = useState(0);

  async function confirmarLimpeza() {
    if (ocupado.current) return;
    ocupado.current = true;
    setApagando(true);
    setErro('');
    try {
      await apagarBancoSemConta();
    } catch {
      setErro('Não foi possível apagar os dados deste aparelho. Tente novamente.');
      return;
    } finally {
      ocupado.current = false;
      setApagando(false);
    }
    setConfirmando(false);
    setVersaoLocal(versao => versao + 1);
    try {
      await semearCategoriasPadrao();
    } catch {
      // A abertura da lista de categorias pode repetir a semeadura.
    } finally {
      avisarBaseAtualizada();
    }
  }

  const chave = sessao.status === 'ativa' ? sessao.uid : `local:${versaoLocal}`;
  const ativa = sessao.status === 'ativa';
  const nome = ativa ? sessao.nome : undefined;
  const iniciais = nome
    ? nome.split(/\s+/).slice(0, 2).map((parte) => parte[0]).join('').toUpperCase()
    : ativa ? sessao.email.slice(0, 2).toUpperCase() : null;
  const abrirConta = () => router.push('/conta');
  const abrirSaida = () => router.push({ pathname: '/conta', params: { sair: '1' } });

  return (
    <SafeAreaView style={estilos.tela} edges={['top']}>
      <Text style={estilos.tituloTela} accessibilityRole="header">Perfil</Text>
      <ScrollView contentContainerStyle={estilos.conteudo}>
        {ativa ? (
        <View style={estilos.cartaoUsuario}>
          <View style={estilos.avatar}>
            {iniciais ? <Text style={estilos.iniciais}>{iniciais}</Text> : <IconePrototipo nome="perfil" />}
          </View>
          <View style={estilos.dadosUsuario}>
            <Text style={estilos.usuario}>{nome ?? 'Minha conta'}</Text>
            <Text style={estilos.textoSuave}>{sessao.email}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Editar perfil"
            onPress={() => router.push({ pathname: '/conta', params: { editar: '1' } })}
            style={estilos.editar}
          >
            <IconePrototipo nome="editar" tamanho={16} />
          </Pressable>
        </View>
        ) : <CartaoVisitante />}

        {ativa ? <CartaoSincronizacao key={`sincronizacao-${chave}`} contaAtiva={ativa} /> : null}
        <SecaoNotificacoes key={`notificacoes-${chave}`} />

        {ativa ? (
          <View>
            <Text style={estilos.tituloSecao} accessibilityRole="header">Conta</Text>
            <Linha rotulo="Conta e dados" onPress={abrirConta} />
          </View>
        ) : null}

        <View>
          <Text style={estilos.tituloSecao} accessibilityRole="header">Finanças</Text>
          <Linha rotulo="Categorias" onPress={() => router.push('/categorias')} />
          <Linha rotulo="Configurações financeiras" onPress={() => router.push('/configuracoes-financeiras')} />
          <Linha rotulo="Preferências de alertas" onPress={() => router.push('/preferencias-alertas')} />
        </View>

        <View>
          <Text style={estilos.tituloSecao} accessibilityRole="header">Geral</Text>
          <Linha rotulo="Conquistas" testID="abrir-conquistas" onPress={() => router.push('/conquistas')} />
          <EntradaTutorial texto="Ver tutorial novamente"
            renderAcao={({ texto, desabilitada, onPress }) => (
              <Linha rotulo={texto} icone="tutorial" desabilitada={desabilitada} onPress={onPress} />
            )}
          />
        </View>

        {sessao.status === 'sem-sessao' ? (
          <View style={estilos.zonaDados}>
            <Text style={estilos.tituloSecao} accessibilityRole="header">Dados deste aparelho</Text>
            {versaoLocal > 0 ? <Aviso tipo="sucesso" texto="Os dados deste aparelho foram apagados." /> : null}
            <Botao rotulo="Apagar dados deste aparelho" tipo="perigoLink" onPress={() => {
              setErro('');
              setConfirmando(true);
            }} />
            <DialogoConta
              visivel={confirmando}
              titulo="Apagar dados deste aparelho?"
              texto="As informações salvas no modo sem conta serão removidas deste aparelho."
              erro={erro}
              onFechar={() => { if (!ocupado.current) setConfirmando(false); }}
              acoes={apagando
                ? [{ rotulo: 'Apagar dados', tipo: 'perigo', carregando: true, onPress: confirmarLimpeza }]
                : [
                    { rotulo: 'Apagar dados', tipo: 'perigo', onPress: confirmarLimpeza },
                    { rotulo: 'Cancelar', tipo: 'link', onPress: () => setConfirmando(false) },
                  ]}
            />
          </View>
        ) : null}

        {ativa && <Linha rotulo="Sair da conta" icone="sair" onPress={abrirSaida} />}

        {/* Só em desenvolvimento: dados de exemplo para testar o app. */}
        {__DEV__ ? <SecaoDesenvolvimento /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

/**
 * Sem conta, o Perfil não finge um usuário: deixa claro que os dados estão só no aparelho
 * e convida a criar uma conta (ação principal) ou entrar.
 */
function CartaoVisitante() {
  return (
    <View style={estilos.visitante}>
      <View style={estilos.selo}>
        <Text style={estilos.seloTexto}>Modo visitante</Text>
      </View>
      <Text accessibilityRole="header" style={estilos.visitanteTitulo}>Seus dados estão só neste aparelho</Text>
      <Text style={estilos.visitanteTexto}>
        Crie uma conta para guardar uma cópia na nuvem e usar o UniCash em outros aparelhos.
      </Text>
      <Botao rotulo="Criar conta" onPress={() => router.push('/conta/cadastro')} testID="perfil-criar-conta" />
      <Botao rotulo="Já tenho conta" tipo="link" onPress={() => router.push('/conta/entrar')} />
    </View>
  );
}

function CartaoSincronizacao({ contaAtiva }: { contaAtiva: boolean }) {
  const sessao = useSessao();
  const uid = contaAtiva && sessao.status === 'ativa' ? sessao.uid : undefined;
  return <ConteudoCartaoSincronizacao key={uid ?? 'local'} uid={uid} />;
}

function ConteudoCartaoSincronizacao({ uid }: { uid?: string }) {
  const { estado, falhou, recarregar } = useEstadoSincronizacao();
  const [salvandoPreferencia, setSalvandoPreferencia] = useState(false);
  const [erroPreferencia, setErroPreferencia] = useState(false);
  const salvando = useRef(false);
  const contaAtiva = uid !== undefined;
  const automatica = estado?.sincronizacaoAutomatica;
  const abrirDetalhes = () => router.push('/sincronizacao');
  const status = estado?.sincronizando ? 'Sincronizando…'
    : estado?.status === 'sem-conexao' ? 'Offline'
    : !contaAtiva ? 'Inativa'
    : estado?.status === 'erro' || falhou ? 'Falha na sincronização'
    : estado?.codigo === 'EX02' ? 'Sessão expirada'
    : estado?.status === 'sincronizado' ? 'Sincronizado' : 'Pendente';
  const ultima = estado?.ultimaSincronizacao;
  const descricao = falhou ? mensagensSincronizacao.EX07
    : !contaAtiva ? 'Seus dados continuam salvos neste dispositivo.'
    : estado?.codigo === 'EX01' && automatica === false
      ? 'Sem conexão. Suas alterações continuam guardadas no aparelho.'
      : estado?.codigo ? mensagensSincronizacao[estado.codigo] : null;
  const tentarDeNovo = falhou || estado?.status === 'erro';
  const entrar = estado?.codigo === 'EX02' || !contaAtiva;
  const acao = tentarDeNovo ? 'Tentar novamente'
    : entrar ? 'Entrar' : estado?.sincronizando ? 'Sincronizando…' : 'Sincronizar agora';

  async function alternarSincronizacaoAutomatica() {
    if (!uid || automatica === undefined || salvando.current) return;
    salvando.current = true;
    setSalvandoPreferencia(true);
    setErroPreferencia(false);
    try {
      await alterarSincronizacaoAutomatica(uid, !automatica);
      await recarregar();
    } catch {
      setErroPreferencia(true);
    } finally {
      salvando.current = false;
      setSalvandoPreferencia(false);
    }
  }

  function agir() {
    if (salvando.current) return;
    if (falhou) void recarregar();
    else if (entrar) router.push('/conta/entrar');
    else void syncService.sincronizarAgora();
  }

  return (
    <View style={estilos.cartaoSync}>
      <Pressable accessibilityRole="button" accessibilityLabel="Detalhes da sincronização"
        onPress={abrirDetalhes} style={estilos.linhaSync}>
        <Text style={estilos.tituloSecao}>Sincronização</Text>
        {estado || falhou ? <Text style={estilos.status}>{status}</Text> : null}
      </Pressable>
      {!estado && !falhou ? <ActivityIndicator color={cores.primaria} /> : (
        <>
          {descricao ? <Text style={estilos.textoSuave}>{descricao}</Text> : null}
          {contaAtiva && !falhou ? (
            <Text style={estilos.textoSuave}>
              Última sincronização: {ultima ? dataHora.format(new Date(ultima)) : 'ainda não realizada'}
            </Text>
          ) : null}
          {contaAtiva && automatica !== undefined ? (
            <ItemInterruptor
              rotulo="Sincronização automática"
              valor={automatica}
              desabilitado={salvandoPreferencia}
              onAlternar={() => void alternarSincronizacaoAutomatica()}
              testID="perfil-sincronizacao-automatica"
            />
          ) : null}
          {erroPreferencia ? (
            <Text accessibilityRole="alert" style={estilos.erroPreferencia}>
              Não foi possível salvar a preferência. Tente novamente.
            </Text>
          ) : null}
          <Pressable accessibilityRole="button" disabled={estado?.sincronizando || salvandoPreferencia}
            onPress={agir} style={estilos.botaoSync}>
            <IconePrototipo nome="sincronizar" tamanho={15} />
            <Text style={estilos.usuario}>{acao}</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

function Linha({ rotulo, icone, testID, desabilitada, onPress }: {
  rotulo: string;
  icone?: NomeIcone;
  testID?: string;
  desabilitada?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" testID={testID} disabled={desabilitada}
      onPress={onPress} style={estilos.linha}>
      {icone ? <IconePrototipo nome={icone} tamanho={18} /> : null}
      <Text style={estilos.linhaTexto}>{rotulo}</Text>
      <IconePrototipo nome="direita" tamanho={12} />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  tituloTela: { fontSize: 22, lineHeight: 28, fontWeight: '600', color: cores.textoPrincipal, paddingHorizontal: 16, paddingVertical: 10 },
  visitante: { backgroundColor: cores.infoSuave, borderRadius: 16, padding: 16, gap: 8 },
  selo: {
    alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: raio.pilula,
    backgroundColor: cores.fundo, borderWidth: 1, borderColor: cores.info,
  },
  seloTexto: { fontSize: 12, fontWeight: '600', color: cores.info },
  visitanteTitulo: { fontSize: 17, lineHeight: 24, fontWeight: '600', color: cores.textoPrincipal },
  visitanteTexto: { fontSize: 14, lineHeight: 20, color: cores.textoSecundario, marginBottom: 4 },
  zonaDados: { gap: 4 },
  conteudo: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 24, gap: 16 },
  cartaoUsuario: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderColor: cores.bordaSutil, borderRadius: raio.cartao, padding: 14,
  },
  avatar: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: cores.neutroSuave,
    alignItems: 'center', justifyContent: 'center',
  },
  iniciais: { fontSize: 19, fontWeight: '600', color: cores.textoPrincipal },
  dadosUsuario: { flex: 1 },
  usuario: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal },
  editar: { minHeight: 44, minWidth: 36, justifyContent: 'center', alignItems: 'center' },
  textoSuave: { fontSize: 13, color: cores.textoSecundario, lineHeight: 18 },
  cartaoSync: {
    padding: 14, gap: 8, borderWidth: 1, borderColor: cores.primaria,
    borderRadius: raio.cartao, backgroundColor: cores.superficie,
  },
  linhaSync: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  status: {
    color: cores.textoInverso, backgroundColor: cores.primaria, fontSize: 11, borderRadius: raio.pilula,
    paddingVertical: 4, paddingHorizontal: 8, overflow: 'hidden',
  },
  erroPreferencia: { color: cores.erro, fontSize: 13 },
  botaoSync: { ...botao.medidas, flexDirection: 'row', gap: 8,
    backgroundColor: cores.fundo, borderColor: cores.bordaControle },
  tituloSecao: { fontSize: 16, fontWeight: '600', color: cores.textoPrincipal },
  linha: {
    minHeight: 44, alignItems: 'center', flexDirection: 'row', gap: 12, paddingVertical: 8,
    borderBottomWidth: 1, borderBottomColor: cores.bordaSutil,
  },
  linhaTexto: { flex: 1, fontSize: 15, color: cores.textoPrincipal },
});
