import { jest } from '@jest/globals';

jest.mock('@react-native-async-storage/async-storage', () => {
  const data = new Map();
  return {
    getItem: jest.fn(async key => data.get(key) ?? null),
    setItem: jest.fn(async (key, value) => {
      data.set(key, value);
    }),
    removeItem: jest.fn(async key => {
      data.delete(key);
    }),
    clear: jest.fn(async () => data.clear()),
  };
});
jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);
jest.mock('react-native-webview', () => ({ WebView: 'WebView' }));
jest.mock('react-native-linear-gradient', () => 'LinearGradient');
