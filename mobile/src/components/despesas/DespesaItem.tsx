import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cores, raio } from '@/lib/theme';
import { formatarBR } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import type { Despesa } from '@/features/despesas/types';

import { ChipPrevisto } from '@/components/ui/ChipPrevisto';
import { ehPrevisto } from '@/features/lancamentos/previsto';

export function DespesaItem({
  despesa,
  categoriaNome,
  onPress,
  compacto = false,
}: {
  despesa: Despesa;
  categoriaNome: string;
  onPress: () => void;
  compacto?: boolean;
}) {
  const tipo = despesa.fixa_ou_variavel && (despesa.fixa_ou_variavel === 'fixa' ? 'Fixa' : 'Variável');
  const importancia = despesa.essencial === null
    ? null
    : (despesa.essencial === 1 ? 'Essencial' : 'Não essencial');
  const classificacao = [tipo, importancia].filter(Boolean).join(' · ');

  return (
    <Pressable onPress={onPress} style={[estilos.linha, compacto && estilos.linhaCompacta]} accessibilityRole="button">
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

        {(ehPrevisto(despesa.data) || !compacto || despesa.sync_status === 'pendente') && (
          <View style={estilos.chips}>
            {ehPrevisto(despesa.data) && <ChipPrevisto />}
            {(!compacto || despesa.sync_status === 'pendente') && (
              <View style={estilos.chip}>
                <Text style={estilos.chipTexto}>
                  {despesa.sync_status === 'pendente' ? 'Sincronização pendente' : 'Sincronizado'}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>

      <Text style={estilos.valor}>− {formatarBRL(despesa.valor_centavos)}</Text>
      {!compacto && <Text style={estilos.seta}>›</Text>}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2FE',
  },
  linhaCompacta: { minHeight: 59, borderBottomColor: cores.borda, paddingVertical: 10 },
  avatarCompacto: { width: 36, height: 36, borderRadius: 18 },
  subCompacto: { color: cores.primaria },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: cores.claro,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarTexto: {
    color: cores.marinho,
    fontWeight: '700',
    fontSize: 13,
  },
  meio: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 6 },
  titulo: { fontSize: 14, fontWeight: '600', color: cores.marinho },
  sub: { fontSize: 12, color: cores.textoSuave, marginTop: 2 },
  classificacao: { fontSize: 11, color: cores.textoSuave, marginTop: 3 },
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
  chipTexto: { fontSize: 10, color: cores.primaria },
  valor: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.erro,
    marginLeft: 8,
  },
  seta: { fontSize: 20, color: cores.primaria, marginLeft: 6 },
});