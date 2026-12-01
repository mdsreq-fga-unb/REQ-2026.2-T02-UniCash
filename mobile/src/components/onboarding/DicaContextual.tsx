import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { gravarMarca, marcaGravada } from '@/features/onboarding/marcas';
import { cores, raio } from '@/lib/theme';

/**
 * Dica de uso único, mostrada no lugar onde a ação acontece (não bloqueia nada). Fica em linha,
 * então leitores de tela a encontram na ordem natural da tela. Some ao tocar em "Entendi".
 */
export function DicaContextual({ chave, texto }: { chave: string; texto: string }) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    let ativo = true;
    marcaGravada(`dica:${chave}`).then((vista) => { if (ativo) setVisivel(!vista); }, () => {});
    return () => { ativo = false; };
  }, [chave]);

  if (!visivel) return null;

  return (
    <View style={estilos.caixa} accessibilityRole="summary" testID={`dica-${chave}`}>
      <Text style={estilos.titulo}>Dica</Text>
      <Text style={estilos.texto}>{texto}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setVisivel(false);
          void gravarMarca(`dica:${chave}`).catch(() => {});
        }}
        style={estilos.botao}
      >
        <Text style={estilos.botaoTexto}>Entendi</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { backgroundColor: cores.infoSuave, borderRadius: raio.cartao, padding: 14, gap: 4, marginBottom: 12 },
  titulo: { fontSize: 13, fontWeight: '600', color: cores.info },
  texto: { fontSize: 14, lineHeight: 20, color: cores.textoPrincipal },
  botao: { alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  botaoTexto: { fontSize: 14, fontWeight: '600', color: cores.primaria },
});
