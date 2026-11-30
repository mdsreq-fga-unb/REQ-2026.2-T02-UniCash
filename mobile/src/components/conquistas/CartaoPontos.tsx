import { StyleSheet, Text, View } from 'react-native';
import { XP_POR_NIVEL } from '@/features/conquistas/config';
import { MSG } from '@/features/conquistas/mensagens';
import { cores, raio } from '@/lib/theme';

/** Cartão de progresso nas conquistas (CQ1). */
export function CartaoPontos({ total, metas, pontosPorMeta }: { total: number; metas: number; pontosPorMeta: number }) {
  const nivel = MSG.nivel(1 + Math.floor(total / XP_POR_NIVEL));
  const proximoNivel = MSG.xpParaProximoNivel(XP_POR_NIVEL - total % XP_POR_NIVEL);

  return (
    <View style={estilos.cartao} accessible accessibilityLabel={`${MSG.totalPontos}: ${total}. ${nivel}. ${proximoNivel}`}>
      <Text style={estilos.rotulo}>{MSG.totalPontos}</Text>
      <Text style={estilos.total}>{String(total)}</Text>
      <Text style={estilos.rotulo}>{nivel}</Text>
      <Text style={estilos.detalhe}>{proximoNivel}</Text>
      <Text style={estilos.detalhe}>{MSG.resumoMetas(metas, pontosPorMeta)}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: { backgroundColor: cores.fundoSuave, borderWidth: 1, borderColor: cores.borda, borderRadius: raio.cartao, padding: 16, gap: 4 },
  rotulo: { fontSize: 14, color: cores.textoSuave },
  total: { fontSize: 32, fontWeight: '700', color: cores.marinho },
  detalhe: { fontSize: 14, color: cores.textoSuave },
});
