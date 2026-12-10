// Gestos (react-native-gesture-handler): mocks oficiais para o ambiente de testes.
require('react-native-gesture-handler/jestSetup');

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('@/features/alertas/notificador', () => ({
  notificadorLocal: { disponivel: async () => false, emitir: jest.fn() },
}));

// A base local real (expo-sqlite) é substituída por SQLite em memória.
jest.mock('@/db/database', () => (() => { const getDb = jest.fn(); return { getDb, getDbDoDono: getDb }; })());
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Habilita o ambiente de testes do React para atualizações com act().
(globalThis as typeof globalThis & {
  IS_REACT_ACT_ENVIRONMENT: boolean;
}).IS_REACT_ACT_ENVIRONMENT = true;
// UC14: permissões de notificação; cada teste sobrescreve os retornos quando precisa.
jest.mock('expo-notifications', () => ({
  getPermissionsAsync: jest.fn(async () => ({ status: 'undetermined', granted: false, canAskAgain: true })),
  requestPermissionsAsync: jest.fn(async () => ({ status: 'granted', granted: true, canAskAgain: true })),
  setNotificationChannelAsync: jest.fn(async () => null),
  scheduleNotificationAsync: jest.fn(async () => 'id-notificacao'),
  setNotificationHandler: jest.fn(),
  addNotificationResponseReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
  getLastNotificationResponse: jest.fn(() => null),
  AndroidImportance: { DEFAULT: 3 },
}));

jest.mock('@react-native-community/datetimepicker', () => ({
  __esModule: true,
  default: () => null,
  DateTimePickerAndroid: { open: jest.fn() },
}));

// Ícones do sistema (SF Symbols / Material Symbols) carregam fonte nativa: nos testes, uma View vazia.
jest.mock('expo-symbols', () => ({
  SymbolView: (props: object) => require('react').createElement(require('react-native').View, props),
}));
// Retorno tátil não tem efeito nos testes.
jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(async () => {}),
  impactAsync: jest.fn(async () => {}),
  notificationAsync: jest.fn(async () => {}),
  ImpactFeedbackStyle: { Light: 'light', Medium: 'medium', Heavy: 'heavy' },
  NotificationFeedbackType: { Success: 'success', Warning: 'warning', Error: 'error' },
}));
// Reanimated: o mock oficial da 4.7 inicializa o módulo nativo e quebra no jest-expo, então usamos
// um mock mínimo com as APIs que o app usa. Animações terminam direto no estado final.
jest.mock('react-native-reanimated', () => {
  const identidade = (componente: unknown) => componente;
  const valorCompartilhado = (inicial: unknown) => {
    const sv = { value: inicial, get: () => sv.value, set: (v: unknown) => { sv.value = v; } };
    return sv;
  };
  const construtor: Record<string, unknown> = {};
  for (const metodo of ['duration', 'delay', 'easing', 'withInitialValues', 'reduceMotion', 'springify', 'damping']) {
    construtor[metodo] = () => construtor;
  }
  // Getters preguiçosos: carregar o react-native dentro da fábrica do mock quebra outros mocks nativos.
  const Animated = {
    get View() { return require('react-native').View; },
    get Text() { return require('react-native').Text; },
    get ScrollView() { return require('react-native').ScrollView; },
    createAnimatedComponent: identidade,
  };
  return {
    __esModule: true,
    default: Animated,
    get View() { return Animated.View; },
    get Text() { return Animated.Text; },
    get ScrollView() { return Animated.ScrollView; },
    createAnimatedComponent: identidade,
    useSharedValue: (inicial: unknown) => jest.requireActual('react').useState(() => valorCompartilhado(inicial))[0],
    useAnimatedStyle: (fabrica: () => object) => fabrica(),
    useReducedMotion: () => false,
    withTiming: (alvo: unknown, _config?: unknown, callback?: (terminou: boolean) => void) => {
      callback?.(true);
      return alvo;
    },
    interpolate: (_valor: number, _entrada: number[], saida: number[]) => saida[saida.length - 1],
    runOnJS: (fn: (...args: unknown[]) => unknown) => fn,
    withSequence: (...passos: unknown[]) => passos[passos.length - 1],
    withRepeat: (passo: unknown) => passo,
    withDelay: (_atraso: number, passo: unknown) => passo,
    Easing: { out: () => (t: number) => t, inOut: () => (t: number) => t, exp: (t: number) => t, cubic: (t: number) => t, quad: (t: number) => t },
    ReduceMotion: { System: 'system', Always: 'always', Never: 'never' },
    FadeInDown: construtor,
    ZoomIn: construtor,
  };
});

// A linha deslizável depende do motor de gestos nativo: nos testes, só o conteúdo da linha.
jest.mock('react-native-gesture-handler/ReanimatedSwipeable', () => ({
  __esModule: true,
  default: ({ children }: { children: unknown }) => children,
}));
