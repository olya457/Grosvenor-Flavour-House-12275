import { AdaptiveRow } from '../components/Responsive';
import React, { useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { beers, snacks, money } from '../data';
import { RootParams } from '../navigation/types';
import { colors, styles as s } from '../theme';
import {
  BackHeader,
  Bar,
  Button,
  Card,
  Rows,
  Screen,
  Stat,
} from '../components/ui';
import { BeerArt } from '../components/BeerArt';
import { BeerRow, FavouriteButton, SnackCard } from './Collection';
import { useApp } from '../store/AppStore';
export function BeerProfile({
  route,
  navigation,
}: NativeStackScreenProps<RootParams, 'Beer'>) {
  const beer = beers.find(b => b.id === route.params.id)!;
  const store = useApp();
  const [note, setNote] = useState(store.notes[beer.id] ?? '');
  const [busy, setBusy] = useState(false);
  const compare = async () => {
    if (!store.comparison.includes(beer.id) && store.comparison.length === 3) {
      Alert.alert(
        'Three beers selected',
        'Remove a beer in Compare before adding another.',
        [
          { text: 'Cancel' },
          {
            text: 'Open Compare',
            onPress: () => navigation.navigate('Main', { screen: 'Compare' }),
          },
        ],
      );
      return;
    }
    try {
      await store.setComparison([...store.comparison, beer.id]);
      navigation.navigate('Main', { screen: 'Compare' });
    } catch {}
  };
  return (
    <Screen
      footer={
        <View style={s.row}>
          <FavouriteButton id={beer.id} />
          <View style={s.grow}>
            <Button title="Add to Compare" icon="compare" onPress={compare} />
          </View>
        </View>
      }
    >
      <BackHeader label="Beer Profile" />
      <BeerArt beer={beer} height={300} />
      <View style={{ gap: 7 }}>
        <Text style={s.label}>{beer.brewery}</Text>
        <Text style={s.title}>{beer.name}</Text>
        <View style={s.wrap}>
          {[beer.style, beer.origin, beer.price].map(v => (
            <Text key={v} style={[s.pill, s.muted, { color: colors.text }]}>
              {v}
            </Text>
          ))}
        </View>
      </View>
      <AdaptiveRow>
        <Stat label="Alcohol" value={`${beer.abv}% ABV`} />
        <Stat label="Bitterness" value={`${beer.ibu} IBU`} />
        <Stat label="Serve at" value={beer.temperature} />
      </AdaptiveRow>
      <Card>
        <Text style={s.h3}>Tasting Profile</Text>
        {Object.entries(beer.profile).map(([key, value]) => (
          <View key={key} style={{ gap: 9, marginTop: 8 }}>
            <View style={s.between}>
              <Text style={s.body}>{key}</Text>
              <Text style={s.h3}>{value}/10</Text>
            </View>
            <Bar value={value} />
          </View>
        ))}
      </Card>
      <Card>
        <Text style={s.label}>AROMA</Text>
        <Text style={s.body}>{beer.aroma}</Text>
        <Text style={[s.label, { marginTop: 16 }]}>PALATE & FINISH</Text>
        <Text style={s.body}>{beer.palate}</Text>
        <View style={s.wrap}>
          {beer.notes.map(n => (
            <Text
              style={[s.pill, s.muted, { color: colors.lightBlue }]}
              key={n}
            >
              {n}
            </Text>
          ))}
        </View>
      </Card>
      <Text style={s.h2}>Ingredients</Text>
      <View style={s.wrap}>
        {beer.ingredients.map(i => (
          <Text style={[s.pill, s.body]} key={i}>
            ♧ {i}
          </Text>
        ))}
      </View>
      <Text style={s.h2}>Serving Recommendations</Text>
      <Rows
        rows={[
          ['Glassware', beer.glass],
          ['Temperature', beer.temperature],
        ]}
      />
      <Card>
        <Text style={s.muted}>The pour</Text>
        <Text style={s.body}>{beer.pour}</Text>
      </Card>
      <Text style={s.h2}>Food Pairings</Text>
      {snacks.filter(x => x.pairing === beer.name).length ? (
        snacks
          .filter(x => x.pairing === beer.name)
          .map(x => <SnackCard key={x.id} snack={x} />)
      ) : (
        <Card>
          <Text style={s.body}>{beer.pairing}</Text>
        </Card>
      )}
      <Card>
        <Text style={s.h3}>Your tasting notes</Text>
        <TextInput
          multiline
          value={note}
          onChangeText={setNote}
          placeholder="What aromas and flavours did you notice?"
          placeholderTextColor={colors.muted}
          style={[
            s.input,
            { minHeight: 110, textAlignVertical: 'top', paddingTop: 12 },
          ]}
          accessibilityLabel="Your tasting notes"
        />
        <Button
          title={busy ? 'Saving…' : 'Save Notes'}
          disabled={busy || note === (store.notes[beer.id] ?? '')}
          onPress={async () => {
            setBusy(true);
            try {
              await store.saveNote(beer.id, note);
            } catch {
            } finally {
              setBusy(false);
            }
          }}
        />
      </Card>
    </Screen>
  );
}
export function SnackProfile({
  route,
}: NativeStackScreenProps<RootParams, 'Snack'>) {
  const snack = snacks.find(x => x.id === route.params.id)!;
  const store = useApp();
  const saved = store.favourites.includes(snack.id);
  const matches = beers.filter(b => b.name === snack.pairing);
  return (
    <Screen
      footer={
        <Button
          title={saved ? 'Saved to Favourites' : 'Save to Favourites'}
          secondary
          icon="heart"
          onPress={() => {
            store.toggleFavourite(snack.id).catch(() => {});
          }}
        />
      }
    >
      <BackHeader label="Snack & Pairing" />
      <Text style={[s.label, { color: colors.amber, marginTop: 20 }]}>
        {snack.category.toUpperCase()}
      </Text>
      <View style={[s.between, { alignItems: 'flex-start' }]}>
        <Text style={[s.title, s.grow, { fontSize: 29 }]}>{snack.name}</Text>
        <Text style={s.h2}>{money(snack.price)}</Text>
      </View>
      <Text style={s.body}>{snack.description}</Text>
      <Text style={[s.h2, { marginTop: 20 }]}>Key Ingredients</Text>
      <View style={s.wrap}>
        {snack.ingredients.map(i => (
          <Text style={[s.pill, s.body]} key={i}>
            ♧ {i}
          </Text>
        ))}
      </View>
      <Card style={{ borderColor: '#fbb54744', backgroundColor: '#fbb54710' }}>
        <Text style={s.body}>
          <Text style={{ color: colors.amber, fontWeight: '700' }}>
            Allergens:{' '}
          </Text>
          {snack.allergens}
        </Text>
      </Card>
      <Text style={[s.h2, { marginTop: 16 }]}>Recommended Pairing</Text>
      {matches.length ? (
        matches.map(beer => <BeerRow key={beer.id} beer={beer} />)
      ) : (
        <Card>
          <Text style={s.h3}>{snack.pairing}</Text>
          <Text style={s.body}>Ask the tasting host about this pairing.</Text>
        </Card>
      )}
    </Screen>
  );
}
