import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TextInput } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from '../src/store/AppStore';
import { Collection } from '../src/screens/Collection';
import { Compare } from '../src/screens/Compare';
import { Venue } from '../src/screens/Venue';
import { RequestSheet } from '../src/components/RequestSheet';
import { Button, Chips, Segments } from '../src/components/ui';
import { events, services } from '../src/data';
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => true,
  useNavigation: () => ({ navigate: mockNavigate, goBack: jest.fn() }),
}));
let store: ReturnType<typeof useApp>;
function Probe() {
  store = useApp();
  return null;
}
async function mount(children: React.ReactNode) {
  let renderer: TestRenderer.ReactTestRenderer;
  await act(async () => {
    renderer = TestRenderer.create(
      <SafeAreaProvider>
        <AppProvider>
          <Probe />
          {children}
        </AppProvider>
      </SafeAreaProvider>,
    );
  });
  return renderer!;
}
beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});
test('searches the collection and clears an empty search', async () => {
  const renderer = await mount(<Collection />);
  await act(async () =>
    renderer.root.findByType(TextInput).props.onChangeText('not-a-real-beer'),
  );
  expect(JSON.stringify(renderer.toJSON())).toContain('No beers found');
  await act(async () =>
    renderer.root
      .findAllByType(Button)
      .find(b => b.props.title === 'Clear Search & Filters')!
      .props.onPress(),
  );
  expect(JSON.stringify(renderer.toJSON())).toContain('Thames Reach Pale Ale');
  await act(async () =>
    renderer.root.findAllByType(Chips)[1].props.onChange('ABV ↓'),
  );
  await act(async () => renderer.unmount());
});
test('compares user-selected beers and removes a selection', async () => {
  const renderer = await mount(<Compare />);
  expect(JSON.stringify(renderer.toJSON())).toContain('Choose your beers');
  await act(async () =>
    store.setComparison(['beers-1', 'beers-13', 'beers-5']),
  );
  await act(async () => renderer.root.findByType(Segments).props.onChange(1));
  expect(JSON.stringify(renderer.toJSON())).toContain("What's the Difference?");
  expect(JSON.stringify(renderer.toJSON())).toContain('West Coast Horizon IPA');
  await act(async () =>
    renderer.root
      .findAllByType(Button)
      .find(b => b.props.title === 'Remove')!
      .props.onPress(),
  );
  expect(store.comparison).toEqual(['beers-13', 'beers-5']);
  await act(async () => renderer.unmount());
});
test('saves a real local event request with the chosen guest count', async () => {
  const renderer = await mount(
    <RequestSheet
      event={events[0]}
      visible
      onClose={jest.fn()}
      initialGuests={2}
    />,
  );
  expect(store.records).toEqual([]);
  await act(async () =>
    renderer.root
      .findAllByType(Button)
      .find(b => b.props.title.startsWith('Save Request'))!
      .props.onPress(),
  );
  expect(store.records[0]).toMatchObject({
    guests: 2,
    total: 90,
    kind: 'event',
    option: 'Table',
  });
  expect(JSON.stringify(renderer.toJSON())).toContain('Request Saved');
  expect(JSON.stringify(renderer.toJSON())).not.toContain('Seats Held');
  await act(async () => renderer.unmount());
});
test('requires a valid user-entered date before saving a service enquiry', async () => {
  const renderer = await mount(
    <RequestSheet
      service={services[0]}
      visible
      onClose={jest.fn()}
      initialGuests={4}
    />,
  );
  const submit = () =>
    renderer.root
      .findAllByType(Button)
      .find(b => b.props.title === 'Save Enquiry')!
      .props.onPress();
  await act(async () => submit());
  expect(store.records).toEqual([]);
  expect(JSON.stringify(renderer.toJSON())).toContain(
    'Enter a valid future date',
  );
  await act(async () =>
    renderer.root.findByType(TextInput).props.onChangeText('2099-12-12'),
  );
  await act(async () => submit());
  expect(store.records[0]).toMatchObject({
    date: '2099-12-12',
    guests: 4,
    total: 240,
  });
  await act(async () => renderer.unmount());
});
test('switches venue tabs to the supplied services', async () => {
  const renderer = await mount(<Venue />);
  await act(async () =>
    renderer.root.findAllByType(Segments)[0].props.onChange(1),
  );
  expect(JSON.stringify(renderer.toJSON())).toContain('Private Beer Tasting');
  await act(async () => renderer.unmount());
});

test('keeps the collection search when folding and unfolding the viewport', async () => {
  const native = require('react-native');
  const dimensions = jest
    .spyOn(native, 'useWindowDimensions')
    .mockReturnValue({ width: 890, height: 626, scale: 3, fontScale: 1 });
  const renderer = await mount(<Collection />);
  await act(async () =>
    renderer.root.findByType(TextInput).props.onChangeText('Thames'),
  );
  dimensions.mockReturnValue({
    width: 320,
    height: 568,
    scale: 2,
    fontScale: 1,
  });
  await act(async () => {
    renderer.update(
      <SafeAreaProvider>
        <AppProvider>
          <Probe />
          <Collection />
        </AppProvider>
      </SafeAreaProvider>,
    );
  });
  expect(renderer.root.findByType(TextInput).props.value).toBe('Thames');
  expect(JSON.stringify(renderer.toJSON())).toContain('Thames Reach Pale Ale');
  dimensions.mockReturnValue({
    width: 890,
    height: 626,
    scale: 3,
    fontScale: 1,
  });
  await act(async () => {
    renderer.update(
      <SafeAreaProvider>
        <AppProvider>
          <Probe />
          <Collection />
        </AppProvider>
      </SafeAreaProvider>,
    );
  });
  expect(renderer.root.findByType(TextInput).props.value).toBe('Thames');
  await act(async () => renderer.unmount());
  dimensions.mockRestore();
});
