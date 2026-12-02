import { useLayout } from '../hooks/useLayout';
import React, { useMemo, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { beers, snacks, money, Beer, Snack } from '../data';
import { Navigation } from '../navigation/types';
import { useApp } from '../store/AppStore';
import { colors, styles as s } from '../theme';
import {
  Bar,
  Button,
  Card,
  Chips,
  Empty,
  Header,
  IconButton,
  Screen,
  Segments,
  BackHeader,
} from '../components/ui';
import { BeerArt } from '../components/BeerArt';
export function FavouriteButton({ id }: { id: string }) {
  const store = useApp();
  return (
    <IconButton
      name="heart"
      label={
        store.favourites.includes(id)
          ? 'Remove from favourites'
          : 'Save to favourites'
      }
      active={store.favourites.includes(id)}
      onPress={() => {
        store.toggleFavourite(id).catch(() => {});
      }}
    />
  );
}
export function SavedLink() {
  const nav = useNavigation<Navigation>();
  const { favourites } = useApp();
  return (
    <View>
      <IconButton
        name="heart"
        label="Open favourites"
        onPress={() => nav.navigate('Favourites')}
      />
      {favourites.length > 0 && (
        <View
          style={{
            position: 'absolute',
            top: -3,
            right: -2,
            backgroundColor: colors.primary,
            borderRadius: 10,
            paddingHorizontal: 5,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 10 }}>
            {favourites.length}
          </Text>
        </View>
      )}
    </View>
  );
}
export function BeerRow({ beer }: { beer: Beer }) {
  const nav = useNavigation<Navigation>();
  return (
    <Card>
      <View style={s.row}>
        <Pressable
          onPress={() => nav.navigate('Beer', { id: beer.id })}
          style={[s.row, s.grow]}
        >
          <View style={{ width: 58 }}>
            <BeerArt beer={beer} height={100} />
          </View>
          <View style={[s.grow, { gap: 6 }]}>
            <Text style={s.h3}>{beer.name}</Text>
            <Text style={s.muted}>
              {beer.style} · {beer.origin}
            </Text>
            <Text style={s.label}>
              {beer.abv}% · {beer.ibu} IBU
            </Text>
          </View>
        </Pressable>
        <FavouriteButton id={beer.id} />
      </View>
    </Card>
  );
}
export function SnackCard({ snack }: { snack: Snack }) {
  const nav = useNavigation<Navigation>();
  return (
    <Card>
      <View style={s.row}>
        <Pressable
          style={[s.grow, { gap: 6 }]}
          onPress={() => nav.navigate('Snack', { id: snack.id })}
        >
          <Text style={[s.label, { color: colors.amber }]}>
            {snack.category.toUpperCase()}
          </Text>
          <Text style={s.h3}>{snack.name}</Text>
          <Text style={s.body} numberOfLines={3}>
            {snack.description}
          </Text>
        </Pressable>
        <FavouriteButton id={snack.id} />
      </View>
      <View style={s.between}>
        <Text style={[s.muted, { color: colors.accent, flex: 1 }]}>
          {snack.pairing}
        </Text>
        <Text style={s.h3}>{money(snack.price)}</Text>
      </View>
    </Card>
  );
}
export function Collection({ saved = false }: { saved?: boolean }) {
  const nav = useNavigation<Navigation>();
  const { favourites } = useApp();
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('Featured');
  const { columns, cardWidth } = useLayout();
  const filtered = useMemo(
    () =>
      beers
        .filter(
          b =>
            (!saved || favourites.includes(b.id)) &&
            `${b.name} ${b.style} ${b.origin}`
              .toLowerCase()
              .includes(query.toLowerCase()) &&
            (filter === 'All' ||
              (filter === 'Pale'
                ? /pale|golden/i
                : filter === 'Hoppy'
                ? /ipa/i
                : filter === 'Belgian'
                ? /belgi|saison|wit/i
                : /porter|stout|dark|dunkel/i
              ).test(b.style)),
        )
        .sort((a, b) =>
          sort === 'Name'
            ? a.name.localeCompare(b.name)
            : sort === 'ABV ↑'
            ? a.abv - b.abv
            : sort === 'ABV ↓'
            ? b.abv - a.abv
            : 0,
        ),
    [query, filter, sort, saved, favourites],
  );
  const filteredSnacks = snacks.filter(
    b =>
      (!saved || favourites.includes(b.id)) &&
      `${b.name} ${b.category} ${b.description}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const reset = () => {
    setQuery('');
    setFilter('All');
    setSort('Featured');
  };
  return (
    <Screen>
      {saved && <BackHeader label="Saved" />}
      <Header
        title={saved ? 'Favourites' : 'Collection'}
        eyebrow={saved ? undefined : 'On tap & in bottle'}
        action={saved ? undefined : <SavedLink />}
      />
      {saved && (
        <Text style={s.body}>Saved on this device · no account needed</Text>
      )}
      <Segments
        items={[
          `Beers · ${
            saved
              ? beers.filter(b => favourites.includes(b.id)).length
              : beers.length
          }`,
          `Snacks · ${
            saved
              ? snacks.filter(b => favourites.includes(b.id)).length
              : snacks.length
          }`,
        ]}
        value={tab}
        onChange={n => {
          setTab(n);
          reset();
        }}
      />
      {!saved && (
        <TextInput
          accessibilityLabel="Search collection"
          placeholder={
            tab
              ? 'Search snacks and small plates'
              : 'Search beers, styles, countries'
          }
          placeholderTextColor={colors.muted}
          style={s.input}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
        />
      )}
      {!tab && !saved && (
        <>
          <Chips
            items={['All', 'Pale', 'Hoppy', 'Belgian', 'Dark']}
            value={filter}
            onChange={setFilter}
          />
          <Chips
            items={['Featured', 'Name', 'ABV ↑', 'ABV ↓']}
            value={sort}
            onChange={setSort}
          />
        </>
      )}
      {(tab ? filteredSnacks.length : filtered.length) === 0 ? (
        <Empty
          title={
            saved
              ? 'Nothing saved yet'
              : tab
              ? 'No snacks found'
              : 'No beers found'
          }
          text={
            saved
              ? 'Tap the heart on any beer or snack in the Collection to keep it here.'
              : `Nothing matches “${query}”. Try a different search or clear your filters.`
          }
          action={
            <Button
              title={saved ? 'Browse Collection' : 'Clear Search & Filters'}
              onPress={() =>
                saved ? nav.navigate('Main', { screen: 'Collection' }) : reset()
              }
            />
          }
        />
      ) : tab ? (
        filteredSnacks.map(snack => <SnackCard key={snack.id} snack={snack} />)
      ) : saved ? (
        filtered.map(beer => <BeerRow key={beer.id} beer={beer} />)
      ) : (
        <View style={[s.wrap, { gap: 12 }]}>
          {filtered.map(beer => (
            <View
              key={beer.id}
              style={{
                width: cardWidth,

                maxWidth: cardWidth,
              }}
            >
              <Card style={{ padding: 8, gap: 10, height: 'auto' }}>
                <Pressable
                  onPress={() => nav.navigate('Beer', { id: beer.id })}
                >
                  <BeerArt beer={beer} height={columns === 1 ? 220 : 185} />
                  <View
                    style={{
                      position: 'absolute',
                      left: 6,
                      top: 7,
                      backgroundColor: '#102e20aa',
                      borderRadius: 8,
                      padding: 5,
                    }}
                  >
                    <Text
                      style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}
                    >
                      {beer.abv}%
                    </Text>
                  </View>
                </Pressable>
                <View style={{ position: 'absolute', right: 8, top: 8 }}>
                  <FavouriteButton id={beer.id} />
                </View>
                <Pressable
                  onPress={() => nav.navigate('Beer', { id: beer.id })}
                  style={{ padding: 4, gap: 7 }}
                >
                  <Text style={[s.h3, { fontSize: 14, minHeight: 36 }]}>
                    {beer.name}
                  </Text>
                  <Text style={[s.muted, { minHeight: 36 }]}>
                    {beer.style} · {beer.origin}
                  </Text>
                  {['Bitterness', 'Sweetness', 'Body'].map((name, i) => (
                    <View style={[s.row, { gap: 6 }]} key={name}>
                      <Text style={[s.muted, { fontSize: 9, width: 38 }]}>
                        {name === 'Bitterness'
                          ? 'Bitter'
                          : name === 'Sweetness'
                          ? 'Sweet'
                          : name}
                      </Text>
                      <Bar
                        value={beer.profile[name as keyof Beer['profile']]}
                        color={[colors.accent, colors.amber, colors.purple][i]}
                      />
                    </View>
                  ))}
                </Pressable>
              </Card>
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}
export function Favourites() {
  return <Collection saved />;
}
