import { AdaptiveRow, ResponsiveGrid } from '../components/Responsive';
import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import LinearGradient from '../components/Gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { events, money } from '../data';
import { images, imageFor } from '../data/images';
import { RootParams, Navigation } from '../navigation/types';
import { colors, styles as s } from '../theme';
import {
  BackHeader,
  Badge,
  Bar,
  Button,
  Card,
  Chips,
  Counter,
  Empty,
  Header,
  Rows,
  Screen,
  Stat,
} from '../components/ui';
import { SavedLink } from './Collection';
import { RequestSheet } from '../components/RequestSheet';
import { eventStart } from '../utils/requests';
export function Events() {
  const nav = useNavigation<Navigation>();
  const [filter, setFilter] = useState('All');
  const [date, setDate] = useState<string | null>(null);
  const featured = events.find(e => eventStart(e) > new Date()) ?? events[0];
  const filtered = events.filter(
    e =>
      (filter === 'All' || e.category === filter) && (!date || e.date === date),
  );
  return (
    <Screen>
      <View style={s.between}>
        <View style={s.row}>
          <Image
            source={images['flavour-house-logo']}
            style={{ width: 34, height: 36 }}
          />
          <View>
            <Text style={[s.label, { fontSize: 9, color: colors.muted }]}>
              GROSVENOR CASINO
            </Text>
            <Text style={s.h3}>Flavour House</Text>
          </View>
        </View>
        <SavedLink />
      </View>
      <View>
        <Header title="Tasting Events" />
        <Text style={s.body}>
          {events.length} sessions · from £
          {Math.min(...events.map(e => e.price))}
        </Text>
      </View>
      <Pressable
        accessibilityLabel={`View ${featured.name}`}
        onPress={() => nav.navigate('Event', { id: featured.id })}
      >
        <ImageBackground
          source={imageFor(featured.name)}
          style={{
            height: 350,
            borderRadius: 26,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <LinearGradient
            colors={['#080c1120', 'transparent', '#080912']}
            style={{ flex: 1, padding: 16, justifyContent: 'space-between' }}
          >
            <View style={s.between}>
              <View style={s.row}>
                <Badge text="Featured" />
                <Badge text={featured.category} color="#10172bdd" />
              </View>
              <Badge text={`£${featured.price}`} color="#090b12cc" />
            </View>
            <View style={{ gap: 10 }}>
              <Text style={[s.h2, { fontSize: 24 }]}>{featured.name}</Text>
              <Text style={s.body} numberOfLines={2}>
                {featured.description}
              </Text>
              <View style={s.between}>
                <Text style={s.muted}>
                  {featured.date} · {featured.time}
                </Text>
                <Button
                  title="Reserve"
                  onPress={() => nav.navigate('Event', { id: featured.id })}
                />
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Pressable>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        {events.map(e => (
          <Pressable
            key={e.id}
            onPress={() => setDate(date === e.date ? null : e.date)}
            style={[
              s.card,
              {
                padding: 12,
                borderRadius: 18,
                minWidth: 58,
                alignItems: 'center',
                backgroundColor: date === e.date ? '#244582' : '#11141e',
              },
            ]}
          >
            <Text style={s.muted}>{e.date.split(' ')[0]}</Text>
            <Text style={s.h2}>{e.date.split(' ')[1]}</Text>
            <Text style={s.label}>{e.date.split(' ')[2]}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={s.between}>
        <Text style={s.h2}>Upcoming</Text>
        <Text style={s.label}>{filtered.length} events</Text>
      </View>
      <Chips
        items={['All', ...new Set(events.map(e => e.category))]}
        value={filter}
        onChange={setFilter}
      />
      {filtered.length === 0 ? (
        <Empty
          title="No sessions match"
          text="Choose another date or category."
          action={
            <Button
              title="Show All Events"
              onPress={() => {
                setDate(null);
                setFilter('All');
              }}
            />
          }
        />
      ) : (
        <ResponsiveGrid>
          {filtered.map(e => (
            <Pressable
              key={e.id}
              onPress={() => nav.navigate('Event', { id: e.id })}
            >
              <Card style={{ padding: 10 }}>
                <View style={[s.row, { alignItems: 'stretch' }]}>
                  <Image
                    source={imageFor(e.name)}
                    style={{ width: 94, height: 138, borderRadius: 16 }}
                  />
                  <View style={[s.grow, { gap: 4 }]}>
                    <Text style={s.label}>{e.category.toUpperCase()}</Text>
                    <Text style={s.h3}>{e.name}</Text>
                    <Text style={s.muted} numberOfLines={2}>
                      {e.description}
                    </Text>
                    <View style={[s.between, { marginTop: 'auto' }]}>
                      <Text style={[s.muted, s.grow]}>
                        {e.date} · {e.time}
                      </Text>
                      <Text style={s.h3}>£{e.price}</Text>
                    </View>
                  </View>
                </View>
              </Card>
            </Pressable>
          ))}
        </ResponsiveGrid>
      )}
    </Screen>
  );
}
export function EventDetail({
  route,
}: NativeStackScreenProps<RootParams, 'Event'>) {
  const event = events.find(e => e.id === route.params.id)!;
  const [guests, setGuests] = useState(1);
  const [open, setOpen] = useState(false);
  const remaining = event.capacity - event.booked;
  const expired = eventStart(event) < new Date();
  const programme = event.programme.split(/\n(?=\d{2}:\d{2} —)/);
  return (
    <Screen
      footer={
        <AdaptiveRow>
          <Counter value={guests} onChange={setGuests} max={remaining} />
          <View style={s.grow}>
            <Button
              title={
                expired
                  ? 'Event has ended'
                  : `Reserve · ${money(event.price * guests)}`
              }
              disabled={remaining < 1 || expired}
              onPress={() => setOpen(true)}
            />
          </View>
        </AdaptiveRow>
      }
    >
      <ImageBackground
        source={imageFor(event.name)}
        style={{ height: 320, marginHorizontal: -16, marginTop: -16 }}
      >
        <LinearGradient
          colors={['#0003', 'transparent', colors.background]}
          style={{ flex: 1, padding: 16 }}
        >
          <BackHeader label="Tasting Event" />
        </LinearGradient>
      </ImageBackground>
      <Badge text={event.category} />
      <Text style={s.title}>{event.name}</Text>
      <Text style={s.body}>{event.description}</Text>
      <AdaptiveRow>
        <Stat label="Date" value={event.date} />
        <Stat label="Starts" value={event.time} />
      </AdaptiveRow>
      <AdaptiveRow>
        <Stat label="Duration" value={event.duration} />
        <Stat label="Price per guest" value={money(event.price)} />
      </AdaptiveRow>
      <Card>
        <View style={s.between}>
          <Text style={s.h3}>Availability</Text>
          <Text style={s.muted}>
            {event.booked} of {event.capacity} booked
          </Text>
        </View>
        <Bar value={event.booked} max={event.capacity} />
        <Text style={s.muted}>
          Programme availability · confirm with the venue
        </Text>
      </Card>
      <Text style={s.h2}>About the Evening</Text>
      <Text style={s.body}>{event.about}</Text>
      <Text style={s.h2}>Tasting Programme</Text>
      <Card>
        {programme.map((part, i) => {
          const [title, ...body] = part.split('\n');
          return (
            <View
              key={i}
              style={[
                s.row,
                {
                  alignItems: 'flex-start',
                  paddingVertical: 9,
                  borderBottomWidth: i === programme.length - 1 ? 0 : 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={s.label}>{title.slice(0, 5)}</Text>
              <View style={[s.grow, { gap: 4 }]}>
                <Text style={s.h3}>{title.slice(8)}</Text>
                {body.length > 0 && (
                  <Text style={s.body}>{body.join('\n')}</Text>
                )}
              </View>
            </View>
          );
        })}
      </Card>
      <Text style={s.h2}>Session Information</Text>
      <Rows
        rows={event.information
          .split('\n')
          .filter(l => l.includes(':'))
          .map(l => {
            const index = l.indexOf(':');
            return [l.slice(0, index), l.slice(index + 1).trim()];
          })}
      />
      {open && (
        <RequestSheet
          event={event}
          visible
          onClose={() => setOpen(false)}
          initialGuests={guests}
        />
      )}
    </Screen>
  );
}
