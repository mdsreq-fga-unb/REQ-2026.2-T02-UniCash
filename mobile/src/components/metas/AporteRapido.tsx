import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/components/conta/Botao';
import { CampoDinheiro } from '@/components/receitas/CampoDinheiro';
import { FolhaInferior } from '@/components/ui/FolhaInferior';
import { adicionarValorGuardado } from '@/features/metas/service';
import { EntradaMetaInvalida, MSG_META } from '@/features/metas/validation';
import { formatarBRL, parseValor } from '@/features/receitas/money';
import { sincronizarEmSegundoPlano } from '@/features/receitas/sync';
import { tatil } from '@/lib/tatil';
import { cores, raio } from '@/lib/theme';

/** Valores de um toque (em reais). */
const VALORES_RAPIDOS = [50, 100, 200];

/**
 * Guardar dinheiro numa meta de investimento em um toque: botões de valor redondo somam direto
 * ao total; "Outro valor" abre uma folha curta. Quem usa recebe o aporte feito para mostrar o
 * aviso com "Desfazer" e recarregar o progresso.
 */
export function AporteRapido({ metaId, objetivo, onAporte, onErro }: {
  metaId: string;
  objetivo: string;
  onAporte: (centavos: number) => void;
  onErro: (mensagem: string) => void;
}) {
  const [salvando, setSalvando] = useState(false);
  const [outroAberto, setOutroAberto] = useState(false);
  const [outroValor, setOutroValor] = useState('');
  const [erroOutro, setErroOutro] = useState<string>();
  const emOperacao = useRef(false);

  async function guardar(centavos: number) {
    if (emOperacao.current) return false;
    emOperacao.current = true;
    setSalvando(true);
    try {
      await adicionarValorGuardado(metaId, centavos);
      sincronizarEmSegundoPlano();
      tatil.sucesso();
      onAporte(centavos);
      return true;
    } catch (erro) {
      const mensagem = erro instanceof EntradaMetaInvalida ? erro.message : MSG_META.falhaSalvar;
      if (outroAberto) setErroOutro(mensagem);
      else onErro(mensagem);
      return false;
    } finally {
      emOperacao.current = false;
      setSalvando(false);
    }
  }

  async function guardarOutro() {
    const valor = parseValor(outroValor);
    if (!valor.ok || valor.centavos <= 0) {
      setErroOutro(valor.ok || valor.erro !== 'limite'
        ? 'Informe um valor maior que zero.'
        : MSG_META.valorAcumuladoLimite);
      return;
    }
    if (await guardar(valor.centavos)) {
      setOutroAberto(false);
      setOutroValor('');
      setErroOutro(undefined);
    }
  }

  return (
    <View style={estilos.caixa}>
      <Text style={estilos.rotulo}>Guardar agora</Text>
      <View style={estilos.linha}>
        {VALORES_RAPIDOS.map((reais) => (
          <Pressable
            key={reais}
            accessibilityRole="button"
            accessibilityLabel={`Guardar ${formatarBRL(reais * 100)} em ${objetivo}`}
            disabled={salvando}
            onPress={() => void guardar(reais * 100)}
            style={({ pressed }) => [estilos.chip, pressed && estilos.chipPressionado, salvando && estilos.inativo]}
          >
            <Text style={estilos.chipTexto}>+{reais}</Text>
          </Pressable>
        ))}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Guardar outro valor em ${objetivo}`}
          disabled={salvando}
          onPress={() => { setErroOutro(undefined); setOutroAberto(true); }}
          style={({ pressed }) => [estilos.chip, estilos.chipOutro, pressed && estilos.chipPressionado]}
        >
          <Text style={estilos.chipOutroTexto}>Outro valor</Text>
        </Pressable>
      </View>

      <FolhaInferior visivel={outroAberto} titulo={`Guardar em ${objetivo}`} onFechar={() => setOutroAberto(false)}>
        <CampoDinheiro
          rotulo="Valor a guardar"
          prefixo="R$"
          value={outroValor}
          onChangeText={setOutroValor}
          erro={erroOutro}
          atalhos={[10, 50, 100, 500]}
          editable={!salvando}
        />
        <Botao rotulo="Guardar" onPress={() => void guardarOutro()} carregando={salvando} testID="guardar-outro-valor" />
      </FolhaInferior>
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { gap: 8 },
  rotulo: { fontSize: 13, fontWeight: '600', color: cores.textoSecundario },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44, minWidth: 64, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center',
    borderRadius: raio.pilula, backgroundColor: cores.neutroSuave,
  },
  chipPressionado: { backgroundColor: cores.bordaSutil },
  chipTexto: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal, fontVariant: ['tabular-nums'] },
  chipOutro: { backgroundColor: cores.fundo, borderWidth: 1, borderColor: cores.bordaSutil },
  chipOutroTexto: { fontSize: 15, fontWeight: '600', color: cores.textoPrincipal },
  inativo: { opacity: 0.6 },
});
