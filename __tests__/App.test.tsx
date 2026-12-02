import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import App from '../App';

jest.useFakeTimers();
test('shows the local branded loading screen before onboarding', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  expect(JSON.stringify(renderer!.toJSON())).toContain('AmberFlavourHouse');
  await act(async () => {
    jest.advanceTimersByTime(5000);
  });
  expect(JSON.stringify(renderer!.toJSON())).toContain('Discover');
  await act(async () => renderer!.unmount());
});
