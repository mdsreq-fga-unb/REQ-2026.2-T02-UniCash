import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/** Retorno tátil discreto. Falhas (aparelho sem motor de vibração, web) são ignoradas. */
function tocar(acao: () => Promise<void>) {
  if (Platform.OS === 'web') return;
  acao().catch(() => {});
}

export const tatil = {
  /** Troca de aba, seleção de opção. */
  selecao: () => tocar(() => Haptics.selectionAsync()),
  /** Toque em ação principal. */
  leve: () => tocar(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  /** Ação concluída com sucesso. */
  sucesso: () => tocar(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
};
