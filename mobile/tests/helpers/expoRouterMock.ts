import * as React from 'react';

export const router = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  dismissTo: jest.fn(),
  canGoBack: jest.fn(() => true),
};

export const usePathname = jest.fn(() => '/');

export const useLocalSearchParams = jest.fn(() => ({ id: 'abc' }));

/** Em teste, o foco acontece uma vez, na montagem. */
export function useFocusEffect(cb: () => void) {
  React.useEffect(cb, [cb]);
}

export function Redirect({ href }: { href: string }) {
  return React.createElement(require('react-native').Text, null, `redirect:${href}`);
}
