import { StyleSheet, Text, View } from 'react-native';
import { Icone } from '@/components/ui/Icone';
import { formatarBR } from '@/features/receitas/dates';
import type { PontuacaoMeta } from '@/features/conquistas/types';
import { cores, raio } from '@/lib/theme';

/** Linha de "XP por meta concluída" [CQ1]. */
export function ItemPontuacao({ pontuacao }: { pontuacao: PontuacaoMeta }) {
  return (
    <View style={estilos.item}>
      <View style={estilos.icone}>
        <Icone nome="bandeira" tamanho={18} cor={cores.alerta} ativo />
      </View>
      <View style={estilos.textos}>
        <Text style={estilos.texto} numberOfLines={2}>{pontuacao.titulo}</Text>
        {pontuacao.concluidaEm && <Text style={estilos.data}>{formatarBR(pontuacao.concluidaEm)}</Text>}
      </View>
      <View style={estilos.xp} accessibilityLabel={`mais ${pontuacao.pontos} XP`}>
        <Text style={estilos.xpTexto}>{`+${pontuacao.pontos} XP`}</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  item: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth, borderColor: cores.bordaSutil,
  },
  icone: { width: 36, height: 36, borderRadius: raio.pilula, backgroundColor: cores.alertaSuave, alignItems: 'center', justifyContent: 'center' },
  textos: { flex: 1, gap: 2 },
  texto: { fontSize: 15, color: cores.textoPrincipal },
  data: { fontSize: 13, color: cores.textoSecundario },
  xp: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: raio.pilula, backgroundColor: cores.sucessoSuave },
  xpTexto: { fontSize: 13, fontWeight: '600', color: cores.sucesso },
});
