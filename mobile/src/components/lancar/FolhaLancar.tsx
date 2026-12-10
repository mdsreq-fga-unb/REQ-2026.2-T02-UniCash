import { StyleSheet, Text, View } from 'react-native';

import { FolhaInferior } from '@/components/ui/FolhaInferior';
import { Icone, type NomeIconeSistema } from '@/components/ui/Icone';
import { Pressionavel } from '@/components/ui/Pressionavel';
import { tatil } from '@/lib/tatil';
import { cores, raio } from '@/lib/theme';

export type TipoLancamento = 'despesa' | 'receita';

const opcoes: { tipo: TipoLancamento; titulo: string; descricao: string; icone: NomeIconeSistema; cor: string; fundo: string }[] = [
  { tipo: 'despesa', titulo: 'Despesa', descricao: 'Dinheiro que saiu', icone: 'despesa', cor: cores.despesa, fundo: cores.despesaSuave },
  { tipo: 'receita', titulo: 'Receita', descricao: 'Dinheiro que entrou', icone: 'receita', cor: cores.receita, fundo: cores.receitaSuave },
];

/**
 * Folha inferior para escolher o tipo de lançamento (despesa primeiro: é o mais frequente).
 */
export function FolhaLancar({ visivel, onFechar, onEscolher }: {
  visivel: boolean;
  onFechar: () => void;
  onEscolher: (tipo: TipoLancamento) => void;
}) {
  return (
    <FolhaInferior visivel={visivel} titulo="O que você quer registrar?" onFechar={onFechar}>
      {opcoes.map((opcao) => (
        <Pressionavel
          key={opcao.tipo}
          accessibilityRole="button"
          accessibilityLabel={`Registrar ${opcao.titulo.toLowerCase()}`}
          accessibilityHint={opcao.descricao}
          onPress={() => { tatil.leve(); onEscolher(opcao.tipo); }}
          style={estilos.opcao}
        >
          <View style={[estilos.opcaoIcone, { backgroundColor: opcao.fundo }]}>
            <Icone nome={opcao.icone} tamanho={24} cor={opcao.cor} ativo />
          </View>
          <View style={estilos.opcaoTextos}>
            <Text style={estilos.opcaoTitulo}>{opcao.titulo}</Text>
            <Text style={estilos.opcaoDescricao}>{opcao.descricao}</Text>
          </View>
        </Pressionavel>
      ))}
    </FolhaInferior>
  );
}

const estilos = StyleSheet.create({
  opcao: {
    flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 72, padding: 12,
    borderRadius: 16, backgroundColor: cores.superficie,
  },
  opcaoIcone: { width: 48, height: 48, borderRadius: raio.pilula, alignItems: 'center', justifyContent: 'center' },
  opcaoTextos: { flex: 1, gap: 2 },
  opcaoTitulo: { fontSize: 16, fontWeight: '600', color: cores.textoPrincipal },
  opcaoDescricao: { fontSize: 13, color: cores.textoSecundario },
});
