import { SymbolView, type AndroidSymbol, type SFSymbol } from 'expo-symbols';
import type { StyleProp, ViewStyle } from 'react-native';

import { cores } from '@/lib/theme';

/**
 * Ícones vetoriais do sistema: SF Symbols no iOS e Material Symbols no Android e na web.
 * Cada nome tem a versão de contorno e a preenchida (usada em estados ativos).
 */
const simbolos = {
  resumo: { ios: 'chart.pie', iosAtivo: 'chart.pie.fill', android: 'pie_chart' },
  movimentacoes: { ios: 'arrow.left.arrow.right', iosAtivo: 'arrow.left.arrow.right', android: 'swap_horiz' },
  metas: { ios: 'target', iosAtivo: 'target', android: 'track_changes' },
  perfil: { ios: 'person.crop.circle', iosAtivo: 'person.crop.circle.fill', android: 'account_circle' },
  mais: { ios: 'plus', iosAtivo: 'plus', android: 'add' },
  receita: { ios: 'arrow.up.circle', iosAtivo: 'arrow.up.circle.fill', android: 'arrow_circle_up' },
  despesa: { ios: 'arrow.down.circle', iosAtivo: 'arrow.down.circle.fill', android: 'arrow_circle_down' },
  categorias: { ios: 'square.grid.2x2', iosAtivo: 'square.grid.2x2.fill', android: 'grid_view' },
  conquistas: { ios: 'star', iosAtivo: 'star.fill', android: 'emoji_events' },
  relatorios: { ios: 'chart.bar', iosAtivo: 'chart.bar.fill', android: 'bar_chart' },
  fechar: { ios: 'xmark', iosAtivo: 'xmark', android: 'close' },
  voltar: { ios: 'chevron.left', iosAtivo: 'chevron.left', android: 'arrow_back' },
  abrir: { ios: 'chevron.down', iosAtivo: 'chevron.down', android: 'expand_more' },
  marcado: { ios: 'checkmark', iosAtivo: 'checkmark', android: 'check' },
  subida: { ios: 'chart.line.uptrend.xyaxis', iosAtivo: 'chart.line.uptrend.xyaxis', android: 'trending_up' },
  bandeira: { ios: 'flag', iosAtivo: 'flag.fill', android: 'flag' },
  estrela: { ios: 'star', iosAtivo: 'star.fill', android: 'star' },
} as const satisfies Record<string, { ios: SFSymbol; iosAtivo: SFSymbol; android: AndroidSymbol }>;

export type NomeIconeSistema = keyof typeof simbolos;

export function Icone({ nome, tamanho = 22, cor = cores.textoSecundario, ativo = false, style }: {
  nome: NomeIconeSistema;
  tamanho?: number;
  cor?: string;
  ativo?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const simbolo = simbolos[nome];
  return (
    <SymbolView
      name={{ ios: ativo ? simbolo.iosAtivo : simbolo.ios, android: simbolo.android, web: simbolo.android }}
      size={tamanho}
      tintColor={cor}
      style={style}
      accessible={false}
      importantForAccessibility="no"
    />
  );
}
