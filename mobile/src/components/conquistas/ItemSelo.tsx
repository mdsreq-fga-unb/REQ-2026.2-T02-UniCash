import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { EtiquetaNivel, Medalha } from '@/components/conquistas/Medalha';
import { Pressionavel } from '@/components/ui/Pressionavel';
import { NOME_NIVEL, type NivelDoSelo } from '@/features/conquistas/niveis';
import type { Selo } from '@/features/conquistas/types';
import { cores } from '@/lib/theme';

/** "2026-10-31" -> "31/10" */
const diaMes = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

/** Item da lista "Selos conquistados" [CQ1]: medalha no metal do nível; abre o detalhe [CQ2]. */
export function ItemSelo({ selo, nivel }: { selo: Selo; nivel: NivelDoSelo }) {
  const data = selo.data ? diaMes(selo.data) : null;
  const rotulo = [selo.nome, `medalha de ${NOME_NIVEL[nivel.nivel].toLowerCase()}`, data].filter(Boolean).join(', ');
  return (
    <Pressionavel
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      onPress={() => router.push({ pathname: '/conquistas/[chave]', params: { chave: selo.chave } })}
      style={estilos.item}
    >
      <Medalha marco={selo.marco} nivel={nivel.nivel} tamanho={44} />
      <View style={estilos.textos}>
        <Text style={estilos.nome}>{selo.nome}</Text>
        <Text style={estilos.descricao}>{selo.descricao}</Text>
        <EtiquetaNivel nivel={nivel.nivel} />
      </View>
      {data && <Text style={estilos.data}>{data}</Text>}
    </Pressionavel>
  );
}

const estilos = StyleSheet.create({
  item: {
    flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth, borderColor: cores.bordaSutil,
  },
  textos: { flex: 1, gap: 4 },
  nome: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal },
  descricao: { fontSize: 13, color: cores.textoSecundario },
  data: { fontSize: 13, color: cores.textoSecundario, fontVariant: ['tabular-nums'] },
});
