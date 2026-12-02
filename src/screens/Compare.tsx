import { AdaptiveRow } from '../components/Responsive';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Line, Polygon, Text as SvgText } from 'react-native-svg';
import { beers, Beer } from '../data';
import { useApp } from '../store/AppStore';
import { colors, styles as s } from '../theme';
import {
  Bar,
  Button,
  Card,
  Empty,
  Header,
  IconButton,
  Screen,
  Segments,
  Sheet,
} from '../components/ui';
import { BeerArt } from '../components/BeerArt';
import { Icon } from '../components/Icon';
const palette = [colors.accent, colors.amber, colors.purple];
const keys = [
  'Bitterness',
  'Sweetness',
  'Body',
  'Aroma intensity',
  'Carbonation',
] as const;
const point = (i: number, r: number) => [
  150 + Math.sin((i * 2 * Math.PI) / 5) * r,
  135 - Math.cos((i * 2 * Math.PI) / 5) * r,
];
export function Radar({ selected }: { selected: Beer[] }) {
  return (
    <Svg width="100%" height={270} viewBox="0 0 300 270">
      {[0.25, 0.5, 0.75, 1].map(f => (
        <Polygon
          key={f}
          points={keys.map((_, i) => point(i, 88 * f).join(',')).join(' ')}
          stroke="#ffffff20"
          fill="none"
        />
      ))}
      {keys.map((key, i) => {
        const [x, y] = point(i, 88);
        const [tx, ty] = point(i, 116);
        return (
          <React.Fragment key={key}>
            <Line x1={150} y1={135} x2={x} y2={y} stroke="#ffffff16" />
            <SvgText
              x={tx}
              y={ty}
              fill={colors.muted}
              fontSize={9}
              textAnchor="middle"
            >
              {key === 'Aroma intensity' ? 'Aroma' : key}
            </SvgText>
          </React.Fragment>
        );
      })}
      {selected.map((beer, i) => (
        <Polygon
          key={beer.id}
          points={keys
            .map((key, j) => point(j, beer.profile[key] * 8.8).join(','))
            .join(' ')}
          fill={palette[i]}
          fillOpacity={0.18}
          stroke={palette[i]}
          strokeWidth={2}
        />
      ))}
    </Svg>
  );
}
export function Compare() {
  const store = useApp();
  const [count, setCount] = useState(store.comparison.length === 3 ? 3 : 2);
  const [picker, setPicker] = useState<number | null>(null);
  const selected = store.comparison
    .map(id => beers.find(b => b.id === id))
    .filter((b): b is Beer => !!b)
    .slice(0, count);
  const pick = (beer: Beer) => {
    const ids = [...store.comparison];
    if (picker === null) return;
    ids[picker] = beer.id;
    store.setComparison(ids.filter(Boolean)).catch(() => {});
    setPicker(null);
  };
  const max = (fn: (b: Beer) => number) =>
    selected.reduce((a, b) => (fn(a) >= fn(b) ? a : b));
  const min = (fn: (b: Beer) => number) =>
    selected.reduce((a, b) => (fn(a) <= fn(b) ? a : b));
  return (
    <Screen>
      <Header eyebrow="Side by side" title="Compare" />
      <Segments
        items={['2 beers', '3 beers']}
        value={count - 2}
        onChange={n => {
          setCount(n + 2);
          if (n === 0)
            store.setComparison(store.comparison.slice(0, 2)).catch(() => {});
        }}
      />
      <View style={[s.row, { alignItems: 'stretch' }]}>
        {Array.from({ length: count }, (_, i) => (
          <Pressable
            key={i}
            accessibilityLabel={`Choose beer ${i + 1}`}
            onPress={() => setPicker(i)}
            style={[
              s.card,
              {
                flex: 1,
                padding: 10,
                borderRadius: 14,
                backgroundColor: '#ffffff0a',
              },
            ]}
          >
            <View style={s.between}>
              <Text
                style={[s.muted, { color: palette[i], flex: 1 }]}
                numberOfLines={1}
              >
                {selected[i]?.name ?? `Beer ${i + 1}`}
              </Text>
              <Icon name="chevron" size={12} />
            </View>
          </Pressable>
        ))}
      </View>
      {selected.length === 0 ? (
        <Empty
          title="Choose your beers"
          text="Select two or three beers to compare their flavour profiles, strength and tasting characteristics."
          action={
            <Button title="Choose First Beer" onPress={() => setPicker(0)} />
          }
        />
      ) : (
        <>
          <AdaptiveRow>
            {selected.map((beer, i) => (
              <View key={beer.id} style={{ flex: 1, gap: 6 }}>
                <BeerArt beer={beer} height={150} />
                <Text style={[s.h3, { textAlign: 'center', fontSize: 13 }]}>
                  {beer.name}
                </Text>
                <Text style={[s.muted, { textAlign: 'center' }]}>
                  {beer.style}
                </Text>
                <Text
                  style={[
                    s.label,
                    {
                      color: palette[i],
                      textAlign: 'center',
                      letterSpacing: 0,
                    },
                  ]}
                >
                  {beer.abv}% · {beer.ibu} IBU
                </Text>
                <Button
                  secondary
                  title="Remove"
                  onPress={() => {
                    store
                      .setComparison(
                        store.comparison.filter(id => id !== beer.id),
                      )
                      .catch(() => {});
                  }}
                />
              </View>
            ))}
          </AdaptiveRow>
          <Card>
            <View style={s.between}>
              <Text style={s.h3}>Flavour Profile</Text>
              <Text style={s.muted}>Scale 0–10</Text>
            </View>
            <Radar selected={selected} />
            <View style={s.wrap}>
              {selected.map((b, i) => (
                <Text key={b.id} style={[s.muted, { color: palette[i] }]}>
                  ● {b.name}
                </Text>
              ))}
            </View>
          </Card>
          <Card>
            <Text style={s.h3}>Key Measures</Text>
            {[
              'Alcohol (ABV)',
              'Bitterness (IBU)',
              ...keys.filter(k => k !== 'Bitterness'),
            ].map(key => {
              const value = (b: Beer) =>
                key === 'Alcohol (ABV)'
                  ? b.abv
                  : key === 'Bitterness (IBU)'
                  ? b.ibu
                  : b.profile[key as keyof Beer['profile']];
              return (
                <View key={key} style={{ gap: 8, marginTop: 10 }}>
                  <View style={s.between}>
                    <Text style={[s.body, { color: colors.text }]}>{key}</Text>
                    <Text style={s.muted}>
                      Range{' '}
                      {(
                        Math.max(...selected.map(value)) -
                        Math.min(...selected.map(value))
                      ).toFixed(1)}
                    </Text>
                  </View>
                  {selected.map((b, i) => (
                    <View key={b.id} style={s.row}>
                      <Bar
                        value={value(b)}
                        max={
                          key === 'Alcohol (ABV)'
                            ? 12
                            : key === 'Bitterness (IBU)'
                            ? 100
                            : 10
                        }
                        color={palette[i]}
                      />
                      <Text
                        style={[s.muted, { width: 55, textAlign: 'right' }]}
                      >
                        {value(b)}
                        {key === 'Alcohol (ABV)'
                          ? '%'
                          : key === 'Bitterness (IBU)'
                          ? ' IBU'
                          : '/10'}
                      </Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </Card>
          <Card>
            <Text style={s.h3}>Flavour Characteristics</Text>
            {selected.map((b, i) => (
              <View
                key={b.id}
                style={{
                  borderLeftWidth: 4,
                  borderColor: palette[i],
                  paddingLeft: 10,
                  gap: 6,
                }}
              >
                <Text style={s.h3}>{b.name}</Text>
                <View style={s.wrap}>
                  {b.notes.map(n => (
                    <Text key={n} style={[s.pill, s.muted]}>
                      {n}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </Card>
          {selected.length > 1 && (
            <Card style={{ borderColor: '#287d4e55' }}>
              <Text style={s.h3}>What's the Difference?</Text>
              <Text style={s.label}>STRENGTH</Text>
              <Text style={s.body}>
                {max(b => b.abv).name} has the highest alcohol content at{' '}
                {max(b => b.abv).abv}%,{' '}
                {(max(b => b.abv).abv - min(b => b.abv).abv).toFixed(1)} points
                above {min(b => b.abv).name}.
              </Text>
              <Text style={s.label}>BITTERNESS</Text>
              <Text style={s.body}>
                {max(b => b.ibu).name} leads with {max(b => b.ibu).ibu} IBU.
              </Text>
              <Text style={s.label}>BODY & SWEETNESS</Text>
              <Text style={s.body}>
                {max(b => b.profile.Body).name} has the fullest body (
                {max(b => b.profile.Body).profile.Body}/10);{' '}
                {max(b => b.profile.Sweetness).name} is the sweetest (
                {max(b => b.profile.Sweetness).profile.Sweetness}/10).
              </Text>
              <Text style={s.label}>AROMA</Text>
              <Text style={s.body}>
                {max(b => b.profile['Aroma intensity']).name}:{' '}
                {max(b => b.profile['Aroma intensity']).notes.join(', ')}.
              </Text>
              <Text style={[s.body, s.pill]}>
                Suggested tasting order:{' '}
                {[...selected]
                  .sort(
                    (a, b) =>
                      a.profile.Body +
                      a.profile['Aroma intensity'] +
                      a.ibu / 10 -
                      (b.profile.Body +
                        b.profile['Aroma intensity'] +
                        b.ibu / 10),
                  )
                  .map(b => b.name)
                  .join(' → ')}
                . Start light and finish with the most intense.
              </Text>
            </Card>
          )}
        </>
      )}
      <Sheet visible={picker !== null} onClose={() => setPicker(null)}>
        <View style={s.between}>
          <Text style={s.h2}>Choose Beer {(picker ?? 0) + 1}</Text>
          <IconButton
            name="close"
            label="Close beer picker"
            onPress={() => setPicker(null)}
          />
        </View>
        {beers.map(b => {
          const inUse =
            store.comparison.includes(b.id) &&
            store.comparison[picker ?? 0] !== b.id;
          return (
            <Pressable
              key={b.id}
              disabled={inUse}
              onPress={() => pick(b)}
              style={[s.row, { paddingVertical: 6, opacity: inUse ? 0.35 : 1 }]}
            >
              <View style={{ width: 40 }}>
                <BeerArt beer={b} height={56} />
              </View>
              <View style={s.grow}>
                <Text style={s.h3}>{b.name}</Text>
                <Text style={s.muted}>
                  {b.style} · {b.abv}%
                </Text>
              </View>
              {inUse ? (
                <Text style={s.muted}>In use</Text>
              ) : (
                store.comparison[picker ?? 0] === b.id && (
                  <Icon name="check" color={colors.accent} />
                )
              )}
            </Pressable>
          );
        })}
      </Sheet>
    </Screen>
  );
}
