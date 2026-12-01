import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cores, raio } from '@/lib/theme';

export interface OpcaoSegmento<T extends string> {
  valor: T;
  rotulo: string;
  /** Visível, mas sem ação (ex.: trocar o tipo de um lançamento que está sendo editado). */
  inerte?: boolean;
}

interface Props<T extends string> {
  opcoes: OpcaoSegmento<T>[];
  valor: T;
  variante?: 'compacto' | 'pilulas';
  ajustarRotulos?: boolean;
  onChange?: (v: T) => void;
}

export function Segmentado<T extends string>({ opcoes, valor, variante, ajustarRotulos, onChange }: Props<T>) {
  const pilulas = variante === 'pilulas';
  const compacto = variante === 'compacto';
  return (
    <View style={[estilos.caixa, pilulas && estilos.caixaPilulas]}>
      {opcoes.map((o) => {
        const ativo = o.valor === valor;
        return (
          <Pressable
            key={o.valor}
            disabled={o.inerte}
            onPress={() => onChange?.(o.valor)}
            style={[
              estilos.segmento,
              ativo && estilos.ativo,
              compacto && estilos.segmentoCompacto,
              pilulas && estilos.pilula,
              pilulas && ativo && estilos.pilulaAtiva,
              ajustarRotulos && estilos.segmentoAjustavel,
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: ativo }}
          >
            <Text
              numberOfLines={ajustarRotulos ? 1 : undefined}
              adjustsFontSizeToFit={ajustarRotulos}
              style={[estilos.texto, ativo && estilos.textoAtivo, pilulas && ativo && estilos.textoPilulaAtiva]}>
              {o.rotulo}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { flexDirection: 'row', backgroundColor: cores.primariaSuave, borderRadius: raio.campo, padding: 3 },
  segmento: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: raio.campo - 2, borderWidth: 1.5, borderColor: 'transparent' },
  segmentoAjustavel: { flex: 0, flexGrow: 1, flexShrink: 1, justifyContent: 'center', paddingHorizontal: 5 },
  ativo: { backgroundColor: cores.fundo, borderColor: cores.primaria },
  caixaPilulas: { backgroundColor: 'transparent', padding: 0, gap: 8 },
  segmentoCompacto: { paddingVertical: 7, borderColor: 'transparent' },
  pilula: { paddingVertical: 5, borderRadius: raio.pilula, borderColor: cores.bordaControle, borderWidth: 1 },
  pilulaAtiva: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  textoPilulaAtiva: { color: cores.textoInverso },
  texto: { color: cores.textoPrincipal, fontSize: 14 },
  textoAtivo: { fontWeight: '700' },
});
