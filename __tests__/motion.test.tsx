import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { AccessibilityInfo, AppState, AppStateStatus } from 'react-native';
import { useMotion, MotionProvider } from '../src/hooks/useMotion';
test('respects reduced motion, pauses in the background and removes listeners', async () => {
  let allowed = false;
  let onMotion: (value: boolean) => void = () => {};
  let onState: (state: AppStateStatus) => void = () => {};
  const removeMotion = jest.fn();
  const removeState = jest.fn();
  const query = jest
    .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
    .mockResolvedValue(false);
  const motion = jest
    .spyOn(AccessibilityInfo, 'addEventListener')
    .mockImplementation((_event, handler) => {
      onMotion = handler as unknown as (value: boolean) => void;
      return { remove: removeMotion } as unknown as ReturnType<
        typeof AccessibilityInfo.addEventListener
      >;
    });
  const state = jest
    .spyOn(AppState, 'addEventListener')
    .mockImplementation((_event, handler) => {
      onState = handler;
      return { remove: removeState };
    });
  function Probe() {
    allowed = useMotion();
    return null;
  }
  let renderer: Renderer.ReactTestRenderer;
  await act(async () => {
    renderer = Renderer.create(
      <MotionProvider>
        <Probe />
      </MotionProvider>,
    );
  });
  await act(async () => onState('active'));
  expect(allowed).toBe(true);
  await act(async () => onMotion(true));
  expect(allowed).toBe(false);
  await act(async () => onMotion(false));
  expect(allowed).toBe(true);
  await act(async () => onState('background'));
  expect(allowed).toBe(false);
  await act(async () => renderer!.unmount());
  expect(removeMotion).toHaveBeenCalled();
  expect(removeState).toHaveBeenCalled();
  query.mockRestore();
  motion.mockRestore();
  state.mockRestore();
});
