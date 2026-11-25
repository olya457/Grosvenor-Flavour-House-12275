import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppProvider, useApp } from '../src/store/AppStore';
import { Alert } from 'react-native';
let store: ReturnType<typeof useApp>;
function Probe() {
  store = useApp();
  return null;
}
async function mount() {
  let renderer: TestRenderer.ReactTestRenderer;
  await act(async () => {
    renderer = TestRenderer.create(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });
  return renderer!;
}
beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});
test('starts empty and persists user choices across remounts', async () => {
  let renderer = await mount();
  expect(store.favourites).toEqual([]);
  expect(store.records).toEqual([]);
  expect(store.comparison).toEqual([]);
  await act(async () => {
    await Promise.all([
      store.toggleFavourite('beers-1'),
      store.toggleFavourite('snacks-1'),
    ]);
    await store.setComparison(['beers-1', 'beers-1', 'beers-2']);
    await store.saveNote('beers-1', 'Biscuit and orange');
    await store.finishOnboarding();
  });
  await act(async () => renderer.unmount());
  renderer = await mount();
  expect(store.favourites).toEqual(['beers-1', 'snacks-1']);
  expect(store.comparison).toEqual(['beers-1', 'beers-2']);
  expect(store.notes['beers-1']).toBe('Biscuit and orange');
  expect(store.onboarded).toBe(true);
  await act(async () => renderer.unmount());
});
test('does not claim success when storage write fails', async () => {
  jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  const renderer = await mount();
  (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(
    new Error('Disk full'),
  );
  await act(async () => {
    await expect(store.toggleFavourite('beers-1')).rejects.toThrow('Disk full');
  });
  expect(store.favourites).toEqual([]);
  expect(Alert.alert).toHaveBeenCalledWith(
    'Could not save',
    expect.any(String),
  );
  await act(async () => renderer.unmount());
});

test('blocks writes when stored data cannot be read safely', async () => {
  await AsyncStorage.setItem('@flavour-house/state-v1', 'invalid-json');
  const renderer = await mount();
  expect(store.loadError).toBe(true);
  await act(async () => {
    await expect(store.finishOnboarding()).rejects.toThrow(
      'Storage could not be loaded',
    );
  });
  expect(await AsyncStorage.getItem('@flavour-house/state-v1')).toBe(
    'invalid-json',
  );
  await act(async () => renderer.unmount());
});
