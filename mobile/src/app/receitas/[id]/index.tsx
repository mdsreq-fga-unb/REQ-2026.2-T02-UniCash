import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useExclusao } from '@/components/receitas/useExclusao';
import { buscarReceita } from '@/features/receitas/service';
import { formatarBR, formatarDataHora } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import { setFeedback } from '@/lib/feedback';
import { MSG } from '@/features/receitas/validation';
import type { Receita, Recorrencia } from '@/features/receitas/types';
import { IconePrototipo } from '@/components/IconePrototipo';
import { cores, raio } from '@/lib/theme';

const UNIDADE: Record<string, [string, string]> = { dia: ['dia', 'dias'], mes: ['mês', 'meses'], ano: ['ano', 'anos'] };

export default function DetalheReceita() {
  const { id, origem } = useLocalSearchParams<{ id: string; origem?: string }>();
  const veioDeMovimentacoes = origem === 'movimentacoes';
  const rotaLista = veioDeMovimentacoes ? '/movimentacoes' : '/receitas';
  const [dados, setDados] = useState<{ receita: Receita; recorrencia: Recorrencia | null } | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erroLeitura, setErroLeitura] = useState(false);

  const exclusao = useExclusao(
    dados
      ? {
          id,
          titulo: dados.receita.titulo,
          valorCentavos: dados.receita.valor_centavos,
          data: dados.receita.data,
          emSerie: !!dados.receita.recorrencia_id,
        }
      : null,
    rotaLista,
  );

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErroLeitura(false);
    try {
      const r = await buscarReceita(id);
      if (!r) {
        // EX06
        setFeedback({ tipo: 'erro', texto: MSG.indisponivel });
        if (veioDeMovimentacoes) router.dismissTo('/movimentacoes');
        else router.replace('/receitas');
        return;
      }
      setDados(r);
    } catch {
      setErroLeitura(true); // EX08
    } finally {
      setCarregando(false);
    }
  }, [id, veioDeMovimentacoes]);

  useFocusEffect(
    useCallback(() => {
      void carregar();
    }, [carregar]),
  );

  if (carregando && !dados) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: cores.fundo }}>
        <ActivityIndicator color={cores.primaria} />
      </View>
    );
  }
  if (erroLeitura || !dados) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: cores.fundo, padding: 24 }}>
        <Text style={{ color: cores.erro, textAlign: 'center' }}>{MSG.falhaLeitura}</Text>
        <Pressable onPress={() => void carregar()} style={{ marginTop: 12, padding: 12 }} accessibilityRole="button">
          <Text style={{ color: cores.primaria, fontWeight: '700' }}>Tentar novamente</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const { receita, recorrencia } = dados;
  const [un1, unN] = recorrencia ? UNIDADE[recorrencia.unidade] : ['', ''];

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      <View style={estilos.cabecalho}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Voltar" style={estilos.voltar}>
          <IconePrototipo nome="voltar" tamanho={14} />
        </Pressable>
        <Text style={estilos.titulo}>Detalhe do lançamento</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.topo}>
          <View style={estilos.avatar}>
            <Text style={estilos.avatarTexto}>{receita.titulo.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={estilos.nome}>{receita.titulo}</Text>
          <Text style={estilos.valor}>+ {formatarBRL(receita.valor_centavos)}</Text>
          <View style={estilos.tag}>
            <Text style={estilos.tagTexto}>Receita</Text>
          </View>
        </View>

        <View style={estilos.cartao}>
          <Linha rotulo="Data" valor={formatarBR(receita.data)} />
          <Linha rotulo="Descrição" valor={receita.descricao ?? '—'} />
          <Linha rotulo="Origem" valor="Registro manual" />
          <Linha
            rotulo="Repetição"
            valor={
              recorrencia
                ? `A cada ${recorrencia.intervalo} ${recorrencia.intervalo === 1 ? un1 : unN}` +
                  (recorrencia.termino ? ` · até ${formatarBR(recorrencia.termino)}` : ' · sem término')
                : 'Não se repete'
            }
          />
          <Linha rotulo="Registrada em" valor={formatarDataHora(receita.criado_em)} />
          <Linha rotulo="Última alteração" valor={formatarDataHora(receita.atualizado_em)} />
          <Linha rotulo="Sincronização" valor={receita.sync_status === 'pendente' ? 'Pendente' : 'Sincronizado'} />
        </View>

        <Pressable
          onPress={() => router.push({ pathname: '/receitas/[id]/editar', params: veioDeMovimentacoes ? { id, origem: 'movimentacoes' } : { id } })}
          style={estilos.primario}
          accessibilityRole="button"
        >
          <IconePrototipo nome="editarAcao" tamanho={14} />
          <Text style={estilos.primarioTexto}>Editar lançamento</Text>
        </Pressable>
        <Pressable onPress={exclusao.iniciar} style={estilos.contorno} accessibilityRole="button">
          <IconePrototipo nome="excluir" tamanho={14} />
          <Text style={estilos.contornoTexto}>Excluir lançamento</Text>
        </Pressable>
      </ScrollView>

      {exclusao.dialogos}
    </SafeAreaView>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={estilos.linha}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <Text style={estilos.linhaValor}>{valor}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  cabecalho: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, minHeight: 48, gap: 10 },
  voltar: { width: 28, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  titulo: { fontSize: 18, fontWeight: '700', color: cores.textoPrincipal },
  conteudo: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 28 },
  topo: { alignItems: 'center', marginBottom: 24 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: cores.primariaSuave,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  avatarTexto: { color: cores.primaria, fontWeight: '700', fontSize: 20 },
  nome: { fontSize: 16, fontWeight: '700', color: cores.textoPrincipal, textAlign: 'center' },
  valor: { fontSize: 32, fontWeight: '800', color: cores.sucesso, marginTop: 4 },
  tag: {
    borderWidth: 1,
    borderColor: cores.bordaSutil,
    borderRadius: raio.pilula,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 8,
    backgroundColor: cores.fundo,
  },
  tagTexto: { fontSize: 13, color: cores.textoPrincipal },
  cartao: {
    borderWidth: 1,
    borderColor: cores.bordaSutil,
    borderRadius: raio.cartao,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 20,
  },
  linha: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: cores.bordaSutil },
  rotulo: { fontSize: 14, color: cores.textoSecundario, marginRight: 16 },
  linhaValor: { flex: 1, fontSize: 14, fontWeight: '700', color: cores.textoPrincipal, textAlign: 'right' },
  primario: {
    backgroundColor: cores.primaria,
    borderRadius: 8,
    minHeight: 44,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primarioTexto: { color: cores.textoInverso, fontWeight: '700', fontSize: 14 },
  contorno: {
    borderWidth: 1.5,
    borderColor: cores.secundaria,
    borderRadius: 8,
    minHeight: 46,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  contornoTexto: { color: cores.textoPrincipal, fontWeight: '700', fontSize: 14 },
});