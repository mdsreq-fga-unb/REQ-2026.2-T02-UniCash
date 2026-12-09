import { StyleSheet, Text, View } from 'react-native';
import { cores, raio } from '@/lib/theme';

/** D32: identifica um lançamento com data futura, que ainda não foi realizado. */
export function ChipPrevisto() {
  return (
    <View style={estilos.chip} accessibilityLabel="Previsto: ainda não realizado">
      <Text style={estilos.texto}>Previsto</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: cores.fundoSuave,
    borderWidth: 1,
    borderColor: cores.primaria,
    borderRadius: raio.pilula,
    paddingHorizontal: 8,
    paddingVertical: 1,
    marginTop: 4,
  },
  texto: { fontSize: 10, fontWeight: '600', color: cores.primaria },
});
