import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Aviso } from '@/components/conta/Aviso';
import { Botao } from '@/components/conta/Botao';
import { carregarDadosDeExemplo, dadosDeExemploCarregados } from '@/features/dev/seed';
import { cores } from '@/lib/theme';

/**
 * Ferramentas de desenvolvimento no Perfil (só aparecem em builds de desenvolvimento, `__DEV__`):
 * carrega dados de exemplo para testar resumo, listas, gestos, metas e conquistas.
 */
export function SecaoDesenvolvimento() {
  const [carregado, setCarregado] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: 'sucesso' | 'erro'; texto: string } | null>(null);

  useEffect(() => {
    let ativo = true;
    dadosDeExemploCarregados().then((sim) => { if (ativo) setCarregado(sim); }, () => {});
    return () => { ativo = false; };
  }, []);

  async function carregar() {
    setCarregando(true);
    setMensagem(null);
    try {
      const resumo = await carregarDadosDeExemplo();
      setCarregado(true);
      setMensagem({
        tipo: 'sucesso',
        texto: `Criados: ${resumo.receitas} receitas, ${resumo.despesas} despesas e ${resumo.metas} metas, com meses bons e ruins dos últimos 9 meses.`,
      });
    } catch (erro) {
      console.warn('Falha ao carregar os dados de exemplo.', erro);
      const detalhe = erro instanceof Error ? erro.message : String(erro);
      setMensagem({ tipo: 'erro', texto: `Não foi possível carregar os dados de exemplo. ${detalhe}` });
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={estilos.secao} testID="secao-desenvolvimento">
      <Text style={estilos.titulo} accessibilityRole="header">Desenvolvimento</Text>
      <Text style={estilos.texto}>
        Cria receitas, despesas e metas de exemplo neste aparelho para testar o app. Visível só em desenvolvimento.
      </Text>
      {mensagem ? <Aviso tipo={mensagem.tipo} texto={mensagem.texto} /> : null}
      <Botao
        rotulo={carregado ? 'Dados de exemplo já carregados' : 'Carregar dados de exemplo'}
        tipo="contorno"
        desabilitado={carregado}
        carregando={carregando}
        onPress={() => void carregar()}
        testID="carregar-dados-exemplo"
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  secao: { gap: 8, padding: 16, borderRadius: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: cores.bordaControle },
  titulo: { fontSize: 16, fontWeight: '600', color: cores.textoPrincipal },
  texto: { fontSize: 13, lineHeight: 18, color: cores.textoSecundario },
});
