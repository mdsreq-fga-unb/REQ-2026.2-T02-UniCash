import { StyleSheet, Text, View } from 'react-native';
import { cores, raio } from '@/lib/theme';
import { formatarBR } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import type { Receita } from '@/features/receitas/types';
import { Pressionavel } from '@/components/ui/Pressionavel';

import { propsDeAcessibilidade, type AcoesDaLinha } from '@/components/ui/acoesDaLinha';


export function ReceitaItem({ receita, onPress, compacto = false, acoes }: {
  receita: Receita;
  onPress: () => void;
  compacto?: boolean;
  acoes?: AcoesDaLinha;
}) {
  return (
    <Pressionavel escala={0.98} onPress={onPress} style={[estilos.linha, compacto && estilos.linhaCompacta]} accessibilityRole="button"
      {...propsDeAcessibilidade(acoes)}>
      <View style={[estilos.avatar, compacto && estilos.avatarCompacto]}>
        <Text style={estilos.avatarTexto}>{receita.titulo.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={estilos.meio}>
        <Text style={estilos.titulo} numberOfLines={1}>
          {receita.titulo}
        </Text>
        <Text style={[estilos.sub, compacto && estilos.subCompacto]}>
          Receita · {formatarBR(receita.data)}
          {receita.recorrencia_id ? ' · Recorrente' : ''}
        </Text>
        {(!compacto || receita.sync_status === 'pendente') && (
          <View style={estilos.chip}>
            <Text style={estilos.chipTexto}>
              {receita.sync_status === 'pendente' ? 'Sincronização pendente' : 'Sincronizado'}
            </Text>
          </View>
        )}
      </View>
      <Text style={estilos.valor}>+ {formatarBRL(receita.valor_centavos)}</Text>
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
  avatarTexto: { color: cores.textoPrincipal, fontWeight: '700', fontSize: 13 },
  meio: { flex: 1 },
  titulo: { fontSize: 14, fontWeight: '600', color: cores.textoPrincipal },
  sub: { fontSize: 12, color: cores.textoSecundario, marginTop: 2 },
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
  valor: { fontSize: 14, fontWeight: '700', color: cores.sucesso, marginLeft: 8 },
  seta: { fontSize: 20, color: cores.textoTerciario, marginLeft: 6 },
});
