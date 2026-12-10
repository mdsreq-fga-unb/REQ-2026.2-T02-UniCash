import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { EstadoConsumo } from '@/components/consumo/IndicadoresConsumo';
import { IconePrototipo, type NomeIcone } from '@/components/IconePrototipo';
import type { SlugCategoriaPadrao } from '@/features/categorias/padroes';
import { formatarBRL } from '@/features/receitas/money';
import { cores, paletaCategorias, raio } from '@/lib/theme';

const categoriasPadrao: Record<SlugCategoriaPadrao, { cor: string; icone: NomeIcone }> = {
  casa: { cor: paletaCategorias.padrao.casa, icone: 'resumo' },
  alimentacao: { cor: paletaCategorias.padrao.alimentacao, icone: 'categoriaAlimentacao' },
  mobilidade: { cor: paletaCategorias.padrao.mobilidade, icone: 'categoriaMobilidade' },
  estudos: { cor: paletaCategorias.padrao.estudos, icone: 'categoriaEstudos' },
  saude: { cor: paletaCategorias.padrao.saude, icone: 'categoriaSaude' },
  lazer: { cor: paletaCategorias.padrao.lazer, icone: 'categoriaLazer' },
  reserva_financeira: { cor: paletaCategorias.padrao.reserva_financeira, icone: 'categoriaReserva' },
};
const coresProprias = paletaCategorias.proprias;

const percentual = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
const diametro = 116;
const metade = diametro / 2;

export function GastosPorCategoria({ estado, total, variante = 'relatorio', onTentarNovamente }: {
  estado: EstadoConsumo;
  total: number;
  variante?: 'pizza' | 'relatorio';
  onTentarNovamente: () => void;
}) {
  const gastos = estado.tipo === 'pronto'
    ? estado.itens.filter((item) => item.gastoCentavos > 0).sort((a, b) => b.gastoCentavos - a.gastoCentavos)
    : [];
  const soma = gastos.reduce((valor, item) => valor + item.gastoCentavos, 0);
  const semCategoria = Math.max(0, total - soma);
  const idsProprias = gastos.filter((item) => !item.categoriaPadrao).map((item) => item.categoriaId).sort();
  const coresPorId = new Map(idsProprias.map((id, indice) => [id, coresProprias[indice % coresProprias.length]]));
  const categorias = gastos.map((item) => {
    const identidade = item.categoriaPadrao ? categoriasPadrao[item.categoriaPadrao] : undefined;
    return {
      ...item,
      cor: identidade?.cor ?? coresPorId.get(item.categoriaId) ?? paletaCategorias.semCategoria,
      icone: identidade?.icone,
    };
  });
  const relatorio = variante === 'relatorio';
  // Preserva as categorias padrão na pizza, mesmo com muitas categorias próprias.
  const padroes = categorias.filter((item) => item.categoriaPadrao);
  const proprias = categorias.filter((item) => !item.categoriaPadrao);
  const limiteProprias = Math.max(1, 8 - padroes.length);
  const outras = !relatorio && proprias.length > limiteProprias
    ? proprias.slice(limiteProprias - 1)
    : [];
  const itens = [
    ...categorias.filter((item) => !outras.includes(item)),
    ...(semCategoria > 0 ? [{
      categoriaId: 'sem-categoria', nome: 'Sem categoria ativa', gastoCentavos: semCategoria,
      cor: paletaCategorias.semCategoria, icone: undefined,
    }] : []),
    ...(outras.length ? [{
      categoriaId: 'outras', nome: 'Outras', cor: paletaCategorias.outras, icone: undefined,
      gastoCentavos: outras.reduce((valor, item) => valor + item.gastoCentavos, 0),
    }] : []),
  ];
  const totalExibido = Math.max(soma, total);
  const fatias = itens.map((item, indice) => ({
    ...item,
    proporcao: item.gastoCentavos / totalExibido,
    inicio: relatorio ? 0 : itens.slice(0, indice)
      .reduce((total, anterior) => total + anterior.gastoCentavos, 0) / totalExibido * 360,
  }));

  return (
    <View style={estilos.cartao}>
      <View style={estilos.topo}>
        <Text accessibilityRole="header" style={estilos.titulo}>
          {relatorio ? 'Despesas por categoria' : 'Gastos por categoria'}
        </Text>
      </View>
      {estado.tipo === 'erro' ? (
        <>
          <Text accessibilityRole="alert" style={estilos.texto}>Não foi possível carregar os gastos por categoria.</Text>
          <Pressable accessibilityRole="button" onPress={onTentarNovamente}>
            <Text style={estilos.link}>Tentar novamente</Text>
          </Pressable>
        </>
      ) : estado.tipo === 'carregando' ? (
        <Text style={estilos.texto}>Calculando gastos…</Text>
      ) : fatias.length === 0 ? (
        <Text style={estilos.texto}>Nenhuma despesa neste mês.</Text>
      ) : relatorio ? (
        <>
          <Text style={estilos.total}>Total: {formatarBRL(totalExibido)}</Text>
          {fatias.map(({ nome, proporcao, gastoCentavos, cor, icone }, indice) => (
            <View key={`${indice}:${nome}`} style={estilos.categoria}>
              <View style={estilos.linhaRelatorio}>
                <MarcadorCategoria cor={cor} icone={icone} />
                <Text style={[estilos.texto, estilos.nome]}>{nome}</Text>
                <Text style={estilos.texto}>{formatarBRL(gastoCentavos)}</Text>
                <Text style={estilos.percentual}>{percentual.format(proporcao)}</Text>
              </View>
              <View style={estilos.trilha}>
                <View style={[estilos.barra, { width: `${proporcao * 100}%`, backgroundColor: cor }]} />
              </View>
            </View>
          ))}
        </>
      ) : (
        <View style={estilos.dados}>
          <View style={estilos.disco} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {fatias.map(({ nome, cor, proporcao, inicio }, indice) => {
              const angulo = proporcao * 360;
              return (
                <View key={`${indice}:${nome}`} style={StyleSheet.absoluteFill}>
                  <MeiaFatia cor={cor} inicio={inicio} angulo={Math.min(180, angulo)} />
                  {angulo > 180 ? <MeiaFatia cor={cor} inicio={inicio + 180} angulo={angulo - 180} /> : null}
                </View>
              );
            })}
          </View>
          <View style={estilos.legenda}>
            {fatias.map(({ nome, cor, proporcao, icone }, indice) => (
              <View key={`${indice}:${nome}`} style={estilos.linha}>
                <MarcadorCategoria cor={cor} icone={icone} />
                <Text style={[estilos.texto, estilos.nome]}>{nome}</Text>
                <Text style={estilos.texto}>{percentual.format(proporcao)}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

function MarcadorCategoria({ cor, icone }: { cor: string; icone?: NomeIcone }) {
  return (
    <View style={[estilos.marcador, { backgroundColor: cor }]}>
      {icone ? <IconePrototipo nome={icone} tamanho={16} style={{ tintColor: cores.textoInverso }} /> : null}
    </View>
  );
}

/** A metade direita da máscara recorta o semicírculo girado em até 180°. */
function MeiaFatia({ cor, inicio, angulo }: { cor: string; inicio: number; angulo: number }) {
  return (
    <View style={[StyleSheet.absoluteFill, { transform: [{ rotate: `${inicio}deg` }] }]}>
      <View style={estilos.mascara}>
        <View style={[estilos.giro, { transform: [{ rotate: `${angulo}deg` }] }]}>
          <View style={[estilos.semicirculo, { backgroundColor: cor }]} />
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: { borderRadius: raio.cartao, borderWidth: 1, borderColor: cores.bordaSutil, padding: 14, gap: 10, marginBottom: 12 },
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  titulo: { color: cores.textoPrincipal, fontWeight: '700', fontSize: 15 },
  link: { color: cores.primaria, fontWeight: '600', fontSize: 13 },
  texto: { color: cores.textoPrincipal, fontSize: 13 },
  total: { color: cores.textoPrincipal, fontSize: 20, fontWeight: '700' },
  categoria: { gap: 4 },
  linhaRelatorio: { flexDirection: 'row', alignItems: 'center', columnGap: 12 },
  percentual: { minWidth: 40, textAlign: 'right', color: cores.textoPrincipal, fontSize: 13, fontWeight: '600' },
  trilha: { height: 8, backgroundColor: cores.trilha, borderRadius: 4, overflow: 'hidden' },
  barra: { height: 8, borderRadius: 4 },
  dados: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 14 },
  disco: { width: diametro, height: diametro },
  mascara: { position: 'absolute', left: metade, width: metade, height: diametro, overflow: 'hidden' },
  giro: { position: 'absolute', left: -metade, width: diametro, height: diametro },
  semicirculo: { width: metade, height: diametro, borderTopLeftRadius: metade, borderBottomLeftRadius: metade },
  legenda: { flex: 1, minWidth: 128, gap: 5 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  nome: { flex: 1 },
  marcador: { width: 21, height: 21, borderRadius: 5, alignItems: 'center', justifyContent: 'center' },
});
