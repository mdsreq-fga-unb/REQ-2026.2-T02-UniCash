/** Ações expostas a leitores de tela e ao toque longo (alternativas ao deslizar). */
export interface AcoesDaLinha {
  onEditar: () => void;
  onExcluir: () => void;
  onLongPress?: () => void;
}

export function propsDeAcessibilidade(acoes?: AcoesDaLinha) {
  if (!acoes) return {};
  return {
    accessibilityActions: [{ name: 'editar', label: 'Editar' }, { name: 'excluir', label: 'Excluir' }],
    onAccessibilityAction: (evento: { nativeEvent: { actionName: string } }) => {
      if (evento.nativeEvent.actionName === 'editar') acoes.onEditar();
      if (evento.nativeEvent.actionName === 'excluir') acoes.onExcluir();
    },
    onLongPress: acoes.onLongPress,
    delayLongPress: 450,
  };
}
