import { useEffect, useState } from 'react';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { ExcluirConta } from '@/components/conta/ExcluirConta';
import { Aviso } from '@/components/conta/Aviso';
import { Botao } from '@/components/conta/Botao';
import { DialogoConta } from '@/components/conta/DialogoConta';
import { EditarPerfil } from '@/components/conta/EditarPerfil';
import { TelaConta } from '@/components/conta/TelaConta';
import { consultarNomeDoPerfil } from '@/features/conta/perfil';
import { obterServicoConta } from '@/features/conta/service';
import { useSessao } from '@/features/conta/sessao';
import { MSG } from '@/features/conta/validation';
import { cores } from '@/lib/theme';

/**
 * Área "Conta" (fluxo principal). Com sessão: encerrar sessão (fluxo D, RF06).
 * Sem sessão: segue para a entrada (A1), de onde se cria conta ou recupera a senha (FA06 vale ao contrário).
 */
export default function Conta() {
  const sessao = useSessao();
  const { editar, sair: abrirSaida } = useLocalSearchParams<{ editar?: string; sair?: string }>();
  const uid = sessao.status === 'ativa' ? sessao.uid : null;
  const [excluindo, setExcluindo] = useState(false);
  const [perfilLido, setPerfilLido] = useState<{ uid: string; nome?: string }>();
  const [editando, setEditando] = useState(false);
  const [encerrada, setEncerrada] = useState(false);
  const [saindo, setSaindo] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [pendentes, setPendentes] = useState<number | null>(null); // FA03
  const [sincronizando, setSincronizando] = useState(false);
  const [erroDialogo, setErroDialogo] = useState<string | null>(null);

  useEffect(() => {
    if (!uid || abrirSaida !== '1' || editar === '1') return;
    let ativa = true;
    void obterServicoConta().contarPendentes().catch(() => 0).then((n) => {
      if (ativa) setPendentes(n);
    });
    return () => { ativa = false; };
  }, [abrirSaida, editar, uid]);

  useEffect(() => {
    if (!uid) return;
    let ativo = true;
    void consultarNomeDoPerfil(uid).then((nome) => {
      if (ativo) setPerfilLido({ uid, nome });
    }).catch(() => {});
    return () => { ativo = false; };
  }, [uid]);

  async function sair() {
    setErro(null);
    setErroDialogo(null);
    setSaindo(true);
    try {
      await obterServicoConta().sair();
      setPendentes(null);
      setEncerrada(true); // D3: informa que a sessão foi encerrada
    } catch {
      setErro(MSG.falhaSair); // EX09: a sessão continua ativa
    } finally {
      setSaindo(false);
    }
  }

  async function aoAcionarSair() {
    const n = await obterServicoConta()
      .contarPendentes()
      .catch(() => 0);
    if (n > 0) setPendentes(n);
    else await sair();
  }

  async function sincronizarESair() {
    setErroDialogo(null);
    setSincronizando(true);
    try {
      await obterServicoConta().sincronizarAgora();
      await sair();
    } catch {
      // Sem conexão, o usuário pode sair mesmo assim; as alterações ficam no aparelho.
      setErroDialogo('Não foi possível sincronizar agora. Você pode sair mesmo assim: as alterações continuam neste aparelho.');
    } finally {
      setSincronizando(false);
    }
  }

  if (encerrada) {
    return (
      <TelaConta titulo="Sessão encerrada" subtitulo="Seus dados continuam disponíveis neste aparelho.">
        <Botao rotulo="Voltar ao início" onPress={() => router.replace('/')} />
        <Botao rotulo="Entrar de novo" tipo="contorno" onPress={() => router.replace('/conta/entrar')} />
      </TelaConta>
    );
  }

  if (excluindo) return <ExcluirConta voltar={() => setExcluindo(false)} />;

  if (sessao.status === 'sem-sessao') return <Redirect href="/conta/entrar" />;

  const nome = sessao.nome ?? (perfilLido?.uid === sessao.uid ? perfilLido.nome : undefined);

  if (editando || editar === '1') {
    return (
      <EditarPerfil key={sessao.uid} perfil={{ ...sessao, nome }} voltar={() => {
        if (editar === '1') router.back();
        else setEditando(false);
      }} />
    );
  }

  return (
    <TelaConta titulo="Conta e dados" subtitulo="Sincronização ativa neste aparelho." onVoltar={() => router.back()}>
      <View style={estilos.cartao}>
        {nome ? (
          <View style={estilos.dadoNome}>
            <Text style={estilos.rotulo}>Nome</Text>
            <Text style={estilos.email}>{nome}</Text>
          </View>
        ) : null}
        <Text style={estilos.rotulo}>E-mail</Text>
        <Text style={estilos.email}>{sessao.email}</Text>
      </View>

      {erro ? <Aviso tipo="erro" texto={erro} /> : null}

      <View style={estilos.acoes}>
        <Botao rotulo="Editar perfil" onPress={() => setEditando(true)} />
        <Botao rotulo="Sair" tipo="contorno" onPress={aoAcionarSair} carregando={saindo} testID="sair" />
      </View>

      {/* Ação irreversível separada das demais, no fim da tela. */}
      <View style={estilos.zonaPerigo}>
        <Text style={estilos.zonaPerigoTitulo}>Zona de risco</Text>
        <Text style={estilos.zonaPerigoTexto}>Apaga sua conta e os dados guardados na nuvem.</Text>
        <Botao rotulo="Excluir conta" tipo="perigoContorno" onPress={() => setExcluindo(true)} />
      </View>

      <DialogoConta
        testID="dialogo-pendentes"
        visivel={pendentes !== null}
        titulo={pendentes === 0 ? 'Sair da conta' : 'Alterações pendentes'}
        texto={pendentes === 0 ? 'Quer encerrar sua sessão neste aparelho?' : `Há ${pendentes ?? 0} ${pendentes === 1 ? 'alteração' : 'alterações'} pendente${pendentes === 1 ? '' : 's'} de sincronização. Quer sincronizar antes de sair?`}
        erro={erroDialogo}
        onFechar={() => setPendentes(null)}
        acoes={[
          ...(pendentes === 0
            ? [{ rotulo: 'Confirmar saída', onPress: sair, carregando: saindo }]
            : [
              { rotulo: 'Sincronizar e sair', onPress: sincronizarESair, carregando: sincronizando },
              { rotulo: 'Sair mesmo assim', tipo: 'contorno' as const, onPress: sair, carregando: saindo },
            ]),
          { rotulo: 'Cancelar', tipo: 'link', onPress: () => setPendentes(null) },
        ]}
      />
    </TelaConta>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    borderWidth: 1,
    borderColor: cores.bordaSutil,
    borderRadius: 12,
    backgroundColor: cores.superficie,
    padding: 14,
    marginBottom: 20,
  },
  dadoNome: { marginBottom: 12 },
  acoes: { gap: 12 },
  zonaPerigo: { marginTop: 32, paddingTop: 20, gap: 8, borderTopWidth: 1, borderTopColor: cores.bordaSutil },
  zonaPerigoTitulo: { fontSize: 15, fontWeight: '600', color: cores.erro },
  zonaPerigoTexto: { fontSize: 13, lineHeight: 18, color: cores.textoSecundario, marginBottom: 4 },
  rotulo: { fontSize: 12, fontWeight: '600', color: cores.textoSecundario },
  email: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal, marginTop: 2 },
});
