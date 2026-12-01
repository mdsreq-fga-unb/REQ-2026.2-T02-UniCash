import { StyleSheet, Text, View } from 'react-native';
import { cores, raio } from '@/lib/theme';
import { formatarBR } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import type { Despesa } from '@/features/despesas/types';
import { Pressionavel } from '@/components/ui/Pressionavel';

import { propsDeAcessibilidade, type AcoesDaLinha } from '@/components/ui/acoesDaLinha';

export function DespesaItem({
  despesa,
  categoriaNome,
  onPress,
  compacto = false,
  acoes,
}: {
  despesa: Despesa;
  categoriaNome: string;
  onPress: () => void;
  compacto?: boolean;
  acoes?: AcoesDaLinha;
}) {
  const tipo = despesa.fixa_ou_variavel && (despesa.fixa_ou_variavel === 'fixa' ? 'Fixa' : 'Variável');
  const importancia = despesa.essencial === null
    ? null
    : (despesa.essencial === 1 ? 'Essencial' : 'Não essencial');
  const classificacao = [tipo, importancia].filter(Boolean).join(' · ');

  return (
    <Pressionavel escala={0.98} onPress={onPress} style={[estilos.linha, compacto && estilos.linhaCompacta]} accessibilityRole="button"
      {...propsDeAcessibilidade(acoes)}>
      <View style={[estilos.avatar, compacto && estilos.avatarCompacto]}>
        <Text style={estilos.avatarTexto}>
          {despesa.titulo.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={estilos.meio}>
        <Text style={estilos.titulo} numberOfLines={1}>
          {despesa.titulo}
        </Text>

        <Text style={[estilos.sub, compacto && estilos.subCompacto]}>
          {compacto ? (importancia ?? tipo ?? 'Despesa') : 'Despesa'} · {formatarBR(despesa.data)}
          {despesa.recorrencia_id ? ' · Recorrente' : ''}
        </Text>

        {!compacto && (
          <>
            <Text style={estilos.sub} testID="categoria-despesa">{categoriaNome}</Text>
            {classificacao ? <Text style={estilos.classificacao}>{classificacao}</Text> : null}
          </>
        )}

        {(!compacto || despesa.sync_status === 'pendente') && (
          <View style={estilos.chip}>
            <Text style={estilos.chipTexto}>
              {despesa.sync_status === 'pendente' ? 'Sincronização pendente' : 'Sincronizado'}
            </Text>
          </View>
        )}
      </View>

      <Text style={estilos.valor}>− {formatarBRL(despesa.valor_centavos)}</Text>
      {!compacto && <Text style={estilos.seta}>›</Text>}
    </Pressionavel>
  );
}

const estilos = StyleSheet.create({
  linha: {
    backgroundColor: cores.fundo, // opaco: cobre as ações reveladas pelo deslizar
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: cores.bordaSutil,
  },
  linhaCompacta: { minHeight: 59, borderBottomColor: cores.bordaSutil, paddingVertical: 10 },
  avatarCompacto: { width: 36, height: 36, borderRadius: 18 },
  subCompacto: { color: cores.textoSecundario },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: cores.primariaSuave,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarTexto: {
    color: cores.textoPrincipal,
    fontWeight: '700',
    fontSize: 13,
  },
  meio: { flex: 1 },
  titulo: { fontSize: 14, fontWeight: '600', color: cores.textoPrincipal },
  sub: { fontSize: 12, color: cores.textoSecundario, marginTop: 2 },
  classificacao: { fontSize: 11, color: cores.textoSecundario, marginTop: 3 },
  chip: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: cores.primaria,
    borderRadius: raio.pilula,
    paddingHorizontal: 8,
    paddingVertical: 1,
    marginTop: 4,
  },
  chipTexto: { fontSize: 10, color: cores.textoSecundario },
  valor: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.despesa,
    marginLeft: 8,
  },
  seta: { fontSize: 20, color: cores.textoTerciario, marginLeft: 6 },
});