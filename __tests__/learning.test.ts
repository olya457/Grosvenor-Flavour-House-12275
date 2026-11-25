import { Alert, Linking } from 'react-native';
import { filterResources, learningResources } from '../src/data/learning';
import { openResource } from '../src/utils/links';
import { layoutFor } from '../src/utils/layout';
test('combines resource search, topic and media filters', () => {
  expect(filterResources('worksheet', 'Article', 'All').map(r => r.id)).toEqual(
    ['tasting-worksheets', 'pairing-worksheet'],
  );
  expect(filterResources('', 'Video', 'All')).toHaveLength(2);
  expect(filterResources('unknown', 'All', 'All')).toEqual([]);
});
test('opens the selected source and handles missing external apps', async () => {
  const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await openResource(learningResources[0]);
  expect(open).toHaveBeenCalledWith(learningResources[0].url);
  open.mockRejectedValueOnce(new Error('No browser'));
  await openResource(learningResources[0]);
  expect(alert).toHaveBeenCalledWith(
    'Could not open this link',
    expect.any(String),
    expect.any(Array),
  );
  open.mockRestore();
  alert.mockRestore();
});
test.each([
  [320, 568, 1, 0, 0],
  [375, 667, 1, 0, 0],
  [466, 678, 1, 0, 0],
  [890, 626, 1, 0, 0],
  [626, 890, 1, 0, 0],
  [1024, 768, 1.6, 32, 32],
  [844, 390, 1, 44, 44],
])(
  'keeps the grid inside a %s by %s viewport',
  (w, h, fontScale, left, right) => {
    const layout = layoutFor(w, h, fontScale, left, right);
    expect(layout.cardWidth).toBeGreaterThan(0);
    expect(
      layout.cardWidth * layout.columns + 12 * (layout.columns - 1),
    ).toBeLessThanOrEqual(layout.innerWidth + 0.01);
    expect(layout.contentWidth + left + right).toBeLessThanOrEqual(w);
    if (fontScale > 1.3 || w === 320) expect(layout.columns).toBe(1);
  },
);
