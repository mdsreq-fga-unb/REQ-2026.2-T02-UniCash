import { useRef, useState } from 'react';
import { router } from 'expo-router';
import { Aviso } from './Aviso';
import { Botao } from './Botao';
import { CampoSenha } from './CampoSenha';
import { TelaConta } from './TelaConta';
import { solicitarExclusaoConta } from '@/features/conta/remocao';
import { ErroConta } from '@/features/conta/types';

export function ExcluirConta({ voltar }: { voltar: () => void }) {
  const ocupada = useRef(false);
  const [senha, setSenha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [recebido, setRecebido] = useState(false);
  const [erro, setErro] = useState('');

  async function confirmar() {
    if (ocupada.current || !senha) return;
    ocupada.current = true;
    setEnviando(true);
    setErro('');
    try {
      await solicitarExclusaoConta(senha, () => setRecebido(true));
    } catch (falha) {
      const codigo = falha instanceof ErroConta ? falha.codigo : null;
      setErro(codigo === 'credenciais'
        ? 'Senha atual incorreta. A solicitação de exclusão não foi enviada.'
        : codigo === 'sem-conexao'
          ? 'Conecte-se à internet para solicitar a exclusão da conta. Nenhum dado foi removido.'
          : 'Não foi possível enviar a solicitação de exclusão. Nenhum dado foi removido. Tente novamente.');
    } finally {
      setEnviando(false);
      setSenha('');
      ocupada.current = false;
    }
  }

  if (recebido) {
    return (
      <TelaConta titulo="Solicitação de exclusão recebida"
        subtitulo={erro ? undefined : 'Os dados desta conta foram apagados deste aparelho.'}>
        <Aviso tipo="sucesso" texto="Prazos previstos: até 30 dias para remover os dados do servidor e até 60 dias para que deixem de constar nas cópias de segurança." />
        {erro ? <Aviso tipo="erro" texto="A limpeza dos dados deste aparelho será concluída quando o aplicativo for aberto novamente." /> : null}
        <Botao rotulo="Voltar à entrada" desabilitado={enviando}
          onPress={() => router.replace('/conta/entrar')} />
      </TelaConta>
    );
  }

  return (
    <TelaConta titulo="Excluir conta"
      subtitulo="Confirme com a senha atual. Esta operação apaga os dados desta conta neste aparelho e solicita a exclusão na nuvem.">
      {erro ? <Aviso tipo="erro" texto={erro} /> : null}
      <CampoSenha rotulo="Senha atual" value={senha} onChangeText={setSenha} editable={!enviando} />
      <Botao rotulo="Confirmar exclusão" onPress={confirmar} carregando={enviando} desabilitado={!senha} />
      <Botao rotulo="Cancelar" onPress={voltar} tipo="link" desabilitado={enviando} />
    </TelaConta>
  );
}
