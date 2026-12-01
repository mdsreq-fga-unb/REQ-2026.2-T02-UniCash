
import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  router,
  useFocusEffect,
  useLocalSearchParams,
} from 'expo-router';

import { buscarDespesa } from '@/features/despesas/service';
import { formatarBR, formatarDataHora } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import { MSG_DESPESA } from '@/features/despesas/validation';
import { useCategoriasAtivas } from '@/features/categorias/useCategoriasAtivas';
import { nomeCategoriaPorId } from '@/features/despesas/categorias';
import type { Despesa } from '@/features/despesas/types';
import { useExclusaoDespesas } from '@/components/despesas/useExclusaoDespesas';
import { IconePrototipo } from '@/components/IconePrototipo';
import { cores, raio } from '@/lib/theme';

const UNIDADE: Record<string, [string, string]> = {
  dia: ['dia', 'dias'],
  mes: ['mês', 'meses'],
  ano: ['ano', 'anos'],
};

export default function DetalheDespesa() {
  const { id, origem } = useLocalSearchParams<{ id: string; origem?: string }>();
  const veioDeMovimentacoes = origem === 'movimentacoes';
  const rotaLista = veioDeMovimentacoes ? '/movimentacoes' : '/despesas';

  const [dados, setDados] = useState<{
    despesa: Despesa;
    recorrencia: {
      intervalo: number;
      unidade: 'dia' | 'mes' | 'ano';
      termino: string | null;
    } | null;
  } | null>(null);

  const [carregando, setCarregando] = useState(true);
  const [erroLeitura, setErroLeitura] = useState(false);
  const [indisponivel, setIndisponivel] = useState(false);

  const {
    itens: categorias,
    carregando: carregandoCategorias,
    erro: erroCategorias,
    recarregar: recarregarCategorias,
  } = useCategoriasAtivas();

  const primeiraFocada = useRef(true);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErroLeitura(false);
    setIndisponivel(false);

    try {
      const resultado = await buscarDespesa(id);

      if (!resultado) {
        setIndisponivel(true);
        return;
      }

      setDados(resultado);
    } catch {
      setErroLeitura(true);
    } finally {
      setCarregando(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      void carregar();

      if (primeiraFocada.current) {
        primeiraFocada.current = false;
      } else {
        void recarregarCategorias();
      }
    }, [carregar, recarregarCategorias]),
  );

  const alvoExclusao = dados
    ? {
        id: dados.despesa.id,
        titulo: dados.despesa.titulo,
        valorCentavos: dados.despesa.valor_centavos,
        data: dados.despesa.data,
        emSerie: Boolean(dados.despesa.recorrencia_id),
      }
    : null;

  const { iniciar, dialogos } = useExclusaoDespesas(alvoExclusao, rotaLista);

  if (carregando && !dados) {
    return (
      <View style={estilos.carregando}>
        <ActivityIndicator color={cores.primaria} />
      </View>
    );
  }

  if (indisponivel) {
    return (
      <SafeAreaView style={estilos.erroTela}>
        <Text style={estilos.erroTexto}>
          {MSG_DESPESA.indisponivel}
        </Text>

        <Pressable
          onPress={() => veioDeMovimentacoes ? router.dismissTo('/movimentacoes') : router.replace('/despesas')}
          style={estilos.tentar}
          accessibilityRole="button"
        >
          <Text style={estilos.primarioTexto}>
            Voltar para despesas
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (erroLeitura || !dados) {
    return (
      <SafeAreaView style={estilos.erroTela}>
        <Text style={estilos.erroTexto}>
          {MSG_DESPESA.falhaLeitura}
        </Text>

        <Pressable
          onPress={() => void carregar()}
          style={estilos.tentar}
          accessibilityRole="button"
        >
          <Text style={estilos.primarioTexto}>Tentar novamente</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const { despesa, recorrencia } = dados;
  const nomeCategoria = nomeCategoriaPorId(despesa.categoria_id, categorias);
  const categoriaIndisponivel =
    !!despesa.categoria_id &&
    !categorias.some(
      (c) => c.id === despesa.categoria_id && c.excluido_em === null,
    );
  const valorCategoria = carregandoCategorias
    ? 'Carregando...'
    : erroCategorias && categoriaIndisponivel
      ? 'Categoria indisponível'
      : nomeCategoria;
  const [un1, unN] = recorrencia
    ? UNIDADE[recorrencia.unidade]
    : ['', ''];

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      <View style={estilos.cabecalho}>
        <Pressable
          onPress={() => router.back()}
          accessibilityLabel="Voltar"
          style={estilos.voltar}
        >
          <IconePrototipo nome="voltar" tamanho={14} />
        </Pressable>

        <Text style={estilos.titulo}>{despesa.recorrencia_id ? 'Despesa recorrente' : 'Detalhe do lançamento'}</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.topo}>
          <View style={estilos.avatar}>
            <Text style={estilos.avatarTexto}>
              {despesa.titulo.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={estilos.nome}>{despesa.titulo}</Text>

          <Text style={estilos.valor}>
            − {formatarBRL(despesa.valor_centavos)}
          </Text>

          <View style={estilos.tag}>
            <Text style={estilos.tagTexto}>Despesa</Text>
          </View>
        </View>

        <View style={estilos.cartao}>
          <Linha rotulo="Data" valor={formatarBR(despesa.data)} />
          <Linha rotulo="Descrição" valor={despesa.descricao ?? '—'} />
          <Linha
            rotulo="Categoria"
            valor={valorCategoria}
          />
          {erroCategorias ? (
            <Pressable
              onPress={recarregarCategorias}
              accessibilityRole="button"
              style={estilos.tentarCategoria}
            >
              <Text style={estilos.tentarCategoriaTexto}>
                Tentar novamente
              </Text>
            </Pressable>
          ) : null}

          <Linha
            rotulo="Classificação"
            valor={
              despesa.fixa_ou_variavel === 'fixa'
                ? 'Fixa'
                : despesa.fixa_ou_variavel === 'variavel'
                  ? 'Variável'
                  : 'Não informada'
            }
          />

          <Linha
            rotulo="Importância"
            valor={
              despesa.essencial === 1
                ? 'Essencial'
                : despesa.essencial === 0
                  ? 'Não essencial'
                  : 'Não informada'
            }
          />

          <Linha
            rotulo="Repetição"
            valor={
              recorrencia
                ? `A cada ${recorrencia.intervalo} ${
                    recorrencia.intervalo === 1 ? un1 : unN
                  }` +
                  (recorrencia.termino
                    ? ` · até ${formatarBR(recorrencia.termino)}`
                    : ' · sem término')
                : 'Não se repete'
            }
          />

          <Linha
            rotulo="Registrada em"
            valor={formatarDataHora(despesa.criado_em)}
          />

          <Linha
            rotulo="Última alteração"
            valor={formatarDataHora(despesa.atualizado_em)}
          />

          <Linha
            rotulo="Sincronização"
            valor={
              despesa.sync_status === 'pendente'
                ? 'Pendente'
                : 'Sincronizado'
            }
          />
        </View>

        <Pressable
          onPress={() =>
            router.push({
              pathname: '/despesas/[id]/editar',
              params: veioDeMovimentacoes ? { id, origem: 'movimentacoes' } : { id },
            })
          }
          style={estilos.primario}
          accessibilityRole="button"
        >
          <IconePrototipo nome="editarAcao" tamanho={14} />
          <Text style={estilos.primarioTexto}>Editar despesa</Text>
        </Pressable>

        <Pressable
          onPress={iniciar}
          style={estilos.destrutivo}
          accessibilityRole="button"
        >
          <IconePrototipo nome="excluir" tamanho={14} />
          <Text style={estilos.destrutivoTexto}>Excluir despesa</Text>
        </Pressable>
      </ScrollView>

      {dialogos}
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
  carregando: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: cores.fundo,
  },
  erroTela: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: cores.fundo,
    padding: 24,
  },
  erroTexto: { color: cores.erro, textAlign: 'center' },
  tentar: {
    marginTop: 12,
    padding: 12,
    backgroundColor: cores.primaria,
    borderRadius: raio.botao,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    minHeight: 48,
    gap: 10,
  },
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
  nome: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.textoPrincipal,
    textAlign: 'center',
  },
  valor: {
    fontSize: 32,
    fontWeight: '800',
    color: cores.erro,
    marginTop: 4,
  },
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
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: cores.bordaSutil,
  },
  rotulo: { fontSize: 14, color: cores.textoSecundario, marginRight: 16 },
  linhaValor: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: cores.textoPrincipal,
    textAlign: 'right',
  },
  tentarCategoria: {
    alignSelf: 'flex-end',
    paddingVertical: 4,
  },
  tentarCategoriaTexto: {
    color: cores.primaria,
    fontSize: 12,
    fontWeight: '700',
  },
  primario: {
    backgroundColor: cores.primaria,
    borderRadius: 8,
    minHeight: 44,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primarioTexto: {
    color: cores.textoInverso,
    fontWeight: '700',
    fontSize: 14,
  },
  destrutivo: {
    borderWidth: 1.5,
    borderColor: cores.secundaria,
    borderRadius: 8,
    minHeight: 44,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  destrutivoTexto: {
    color: cores.textoPrincipal,
    fontWeight: '700',
    fontSize: 14,
  },
});
