import { StyleSheet, Text, View } from 'react-native';
import { BarraProgresso } from '@/components/ui/BarraProgresso';
import { Icone } from '@/components/ui/Icone';
import { XP_POR_NIVEL } from '@/features/conquistas/config';
import { MSG } from '@/features/conquistas/mensagens';
import { cores, raio } from '@/lib/theme';

const medalhas = [
  { nivelMinimo: 5, nome: 'Ouro', icone: '🥇' },
  { nivelMinimo: 3, nome: 'Prata', icone: '🥈' },
];
const medalhaInicial = { nome: 'Bronze', icone: '🥉' };

/** Cartão de progresso nas conquistas (CQ1): nível em destaque e barra até o próximo nível. */
export function CartaoPontos({ total, metas, pontosPorMeta }: { total: number; metas: number; pontosPorMeta: number }) {
  const numeroNivel = 1 + Math.floor(total / XP_POR_NIVEL);
  const nivel = MSG.nivel(numeroNivel);
  const medalha = medalhas.find(({ nivelMinimo }) => numeroNivel >= nivelMinimo) ?? medalhaInicial;
  const rotuloMedalha = `Medalha de ${medalha.nome}`;
  const xpNoNivel = total % XP_POR_NIVEL;
  const proximoNivel = MSG.xpParaProximoNivel(XP_POR_NIVEL - xpNoNivel);

  return (
    <View style={estilos.cartao} accessible accessibilityLabel={`${MSG.totalPontos}: ${total}. ${nivel}. ${rotuloMedalha}. ${proximoNivel}`}>
      <View style={estilos.topo}>
        <View style={estilos.selo}>
          <Icone nome="estrela" tamanho={26} cor={cores.secundaria} ativo />
          <Text style={estilos.seloNumero}>{numeroNivel}</Text>
        </View>
        <View style={estilos.textos}>
          <View style={estilos.linhaNivel}>
            <Text style={estilos.nivel}>{nivel}</Text>
            <Text style={estilos.medalha}>{medalha.icone} {medalha.nome}</Text>
          </View>
          <Text style={estilos.rotulo}>{MSG.totalPontos}</Text>
          <Text style={estilos.total}>{String(total)}</Text>
        </View>
      </View>
      <BarraProgresso percentual={(xpNoNivel / XP_POR_NIVEL) * 100} cor={cores.receitaSobreEscuro} altura={10} />
      <Text style={estilos.detalhe}>{proximoNivel}</Text>
      <Text style={estilos.detalhe}>{MSG.resumoMetas(metas, pontosPorMeta)}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: cores.secundaria, borderRadius: 20, padding: 20, gap: 10,
    shadowColor: cores.secundaria, shadowOpacity: 0.18, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 6,
  },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  selo: {
    width: 64, height: 64, borderRadius: raio.pilula, backgroundColor: cores.receitaSobreEscuro,
    alignItems: 'center', justifyContent: 'center',
  },
  seloNumero: { position: 'absolute', bottom: 6, fontSize: 11, fontWeight: '700', color: cores.secundaria },
  textos: { flex: 1 },
  linhaNivel: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', columnGap: 8 },
  medalha: { fontSize: 14, fontWeight: '600', color: cores.sobreEscuro },
  nivel: { fontSize: 17, lineHeight: 24, fontWeight: '600', color: cores.sobreEscuro },
  rotulo: { fontSize: 13, color: cores.sobreEscuroSuave },
  total: { fontSize: 32, lineHeight: 38, fontWeight: '700', color: cores.sobreEscuro, fontVariant: ['tabular-nums'] },
  detalhe: { fontSize: 13, lineHeight: 18, color: cores.sobreEscuroSuave },
});
