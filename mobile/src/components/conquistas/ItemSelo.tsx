import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Medalha } from '@/components/conquistas/Medalha';
import { Pressionavel } from '@/components/ui/Pressionavel';
import type { Selo } from '@/features/conquistas/types';
import { cores, raio } from '@/lib/theme';

/** "2026-10-31" -> "31/10" */
const diaMes = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

/** Item da lista "Selos conquistados" [CQ1]; abre o detalhe [CQ2]. */
export function ItemSelo({ selo }: { selo: Selo }) {
  const data = selo.data ? diaMes(selo.data) : null;
  return (
    <Pressionavel
      escala={0.98}
      accessibilityRole="button"
      accessibilityLabel={data ? `${selo.nome}, ${data}` : selo.nome}
      onPress={() => router.push({ pathname: '/conquistas/[chave]', params: { chave: selo.chave } })}
      style={estilos.item}
    >
      <Medalha marco={selo.marco} tamanho={48} />
      <View style={estilos.textos}>
        <Text style={estilos.nome}>{selo.nome}</Text>
        <Text style={estilos.descricao}>{selo.descricao}</Text>
      </View>
      {data && <Text style={estilos.data}>{data}</Text>}
    </Pressionavel>
  );
}

const estilos = StyleSheet.create({
  item: {
    flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12, marginBottom: 8,
    borderRadius: raio.cartao, backgroundColor: cores.superficie,
  },
  textos: { flex: 1, gap: 2 },
  nome: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal },
  descricao: { fontSize: 13, color: cores.textoSecundario },
  data: { fontSize: 13, color: cores.textoSecundario },
});
