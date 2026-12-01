import { StyleSheet, Text, View } from 'react-native';
import { XP_POR_NIVEL } from '@/features/conquistas/config';
import { MSG } from '@/features/conquistas/mensagens';
import { cores, raio } from '@/lib/theme';

const medalhas = [
  { nivelMinimo: 5, nome: 'Ouro', icone: '🥇' },
  { nivelMinimo: 3, nome: 'Prata', icone: '🥈' },
];
const medalhaInicial = { nome: 'Bronze', icone: '🥉' };

/** Cartão de progresso nas conquistas (CQ1). */
export function CartaoPontos({ total, metas, pontosPorMeta }: { total: number; metas: number; pontosPorMeta: number }) {
  const numeroNivel = 1 + Math.floor(total / XP_POR_NIVEL);
  const nivel = MSG.nivel(numeroNivel);
  const medalha = medalhas.find(({ nivelMinimo }) => numeroNivel >= nivelMinimo) ?? medalhaInicial;
  const rotuloMedalha = `Medalha de ${medalha.nome}`;
  const proximoNivel = MSG.xpParaProximoNivel(XP_POR_NIVEL - total % XP_POR_NIVEL);

  return (
    <View style={estilos.cartao} accessible accessibilityLabel={`${MSG.totalPontos}: ${total}. ${nivel}. ${rotuloMedalha}. ${proximoNivel}`}>
      <Text style={estilos.rotulo}>{MSG.totalPontos}</Text>
      <Text style={estilos.total}>{String(total)}</Text>
      <View style={estilos.linhaNivel}>
        <Text style={estilos.rotulo}>{nivel}</Text>
        <Text style={estilos.medalha}>{medalha.icone} {medalha.nome}</Text>
      </View>
      <Text style={estilos.detalhe}>{proximoNivel}</Text>
      <Text style={estilos.detalhe}>{MSG.resumoMetas(metas, pontosPorMeta)}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: { backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.bordaSutil, borderRadius: raio.cartao, padding: 16, gap: 4 },
  rotulo: { fontSize: 14, color: cores.textoSecundario },
  total: { fontSize: 32, fontWeight: '700', color: cores.textoPrincipal },
  linhaNivel: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', columnGap: 8 },
  medalha: { fontSize: 14, fontWeight: '600', color: cores.textoPrincipal },
  detalhe: { fontSize: 14, color: cores.textoSecundario },
});
