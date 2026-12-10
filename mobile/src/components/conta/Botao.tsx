import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import { cores, botao } from '@/lib/theme';
import { Pressionavel } from '@/components/ui/Pressionavel';

type Tipo = 'primario' | 'contorno' | 'link' | 'perigo' | 'perigoLink' | 'perigoContorno';

interface Props {
  rotulo: string;
  onPress: () => void;
  tipo?: Tipo;
  carregando?: boolean;
  desabilitado?: boolean;
  testID?: string;
}

export function Botao({ rotulo, onPress, tipo = 'primario', carregando, desabilitado, testID }: Props) {
  const inativo = desabilitado || carregando;
  const corTexto = tipo === 'primario' || tipo === 'perigo'
    ? cores.textoInverso
    : tipo === 'perigoLink' || tipo === 'perigoContorno' ? cores.erro
    : tipo === 'contorno' ? cores.textoPrincipal : cores.primaria;
  return (
    <Pressionavel
      testID={testID}
      onPress={onPress}
      disabled={inativo}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityState={{ disabled: !!inativo, busy: !!carregando }}
      style={[estilos.base, estilos[tipo], inativo && { opacity: 0.6 }]}
    >
      {carregando ? (
        <ActivityIndicator color={corTexto} />
      ) : (
        <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85}
          style={[estilos.texto, { color: corTexto }, (tipo === 'link' || tipo === 'perigoLink') && estilos.textoLink]}>{rotulo}</Text>
      )}
    </Pressionavel>
  );
}

const estilos = StyleSheet.create({
  base: { ...botao.medidas },
  primario: { backgroundColor: cores.primaria },
  perigo: { backgroundColor: cores.erro },
  contorno: { backgroundColor: cores.fundo, borderColor: cores.bordaControle },
  link: { paddingVertical: 10, minHeight: 44 },
  perigoLink: { paddingVertical: 10, minHeight: 44 },
  perigoContorno: { backgroundColor: cores.fundo, borderColor: cores.erro },
  texto: { ...botao.texto },
  textoLink: { fontWeight: '600', fontSize: 14 },
});
