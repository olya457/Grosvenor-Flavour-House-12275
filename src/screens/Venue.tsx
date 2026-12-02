import { AdaptiveRow, ResponsiveGrid } from '../components/Responsive';
import React, { useState } from 'react';
import { Image, ImageBackground, Pressable, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { services, money } from '../data';
import { images } from '../data/images';
import { roomHours, requirements, visiting, faqs } from '../data/venue';
import { RootParams, Navigation } from '../navigation/types';
import { colors, styles as s } from '../theme';
import {
  BackHeader,
  Badge,
  Button,
  Card,
  Header,
  Screen,
  Segments,
  Stat,
} from '../components/ui';
import { RequestSheet } from '../components/RequestSheet';
import { Icon } from '../components/Icon';
export function Venue() {
  const nav = useNavigation<Navigation>();
  const [tab, setTab] = useState(0);
  const [hours, setHours] = useState(0);
  const [expanded, setExpanded] = useState<number[]>([]);
  return (
    <Screen>
      <Header title="Venue" eyebrow="Plan your visit" />
      <Segments
        items={['Visitor Info', 'Tasting Services']}
        value={tab}
        onChange={setTab}
      />
      {tab ? (
        <>
          <Text style={s.body}>
            Book the tasting room for your group, your team or your celebration.
            Every experience is led by our cellar team.
          </Text>
          <ResponsiveGrid>
            {services.map(service => (
              <Pressable
                key={service.id}
                onPress={() => nav.navigate('Service', { id: service.id })}
              >
                <Card>
                  <View style={s.between}>
                    <Badge text={service.category} color="#080b13" />
                    <Text style={s.h3}>{service.price}</Text>
                  </View>
                  <View style={s.between}>
                    <Text style={[s.h2, s.grow, { fontSize: 21 }]}>
                      {service.name}
                    </Text>
                    <Icon name="chevron" />
                  </View>
                  <Text style={s.body} numberOfLines={3}>
                    {service.description}
                  </Text>
                  <Text style={s.muted}>
                    {service.guests} · {service.duration}
                  </Text>
                </Card>
              </Pressable>
            ))}
          </ResponsiveGrid>
          <Card>
            <Text style={s.muted}>
              Final arrangements, availability and prices are confirmed by the
              venue events team.
            </Text>
          </Card>
        </>
      ) : (
        <>
          <Card style={{ borderColor: '#799cff33' }}>
            <View style={s.row}>
              <Image
                source={images['flavour-house-logo']}
                style={{ width: 54, height: 56 }}
              />
              <Text style={[s.h2, s.grow, { fontSize: 21 }]}>
                Grosvenor Flavour House
              </Text>
            </View>
            <Text style={s.body}>
              Grosvenor Flavour House is a renowned venue combining modern elegance,
              exceptional hospitality and a vibrant atmosphere. With its stylish
              restaurant and bar, the venue offers an inviting setting to
              explore distinctive flavours, discover British beer and cider
              traditions, and enjoy carefully selected food pairings.
            </Text>
          </Card>
          <AdaptiveRow>
            <Stat label="Photo ID required" value="18+" />
            <Stat label="Dress code" value="Smart casual" />
            <Stat label="Location" value="Level 1" />
          </AdaptiveRow>
          <Card>
            <Text style={s.h3}>Opening Hours</Text>
            <Segments
              items={['Tasting Room', 'Venue']}
              value={hours}
              onChange={setHours}
            />
            {hours ? (
              <Text style={s.body}>
                Please confirm current venue opening hours at reception.
                Tasting room hours are shown separately.
              </Text>
            ) : (
              roomHours.map(([day, time]) => (
                <View
                  key={day}
                  style={[
                    s.between,
                    {
                      paddingVertical: 9,
                      borderTopWidth: 1,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Text style={[s.body, s.grow]}>{day}</Text>
                  <Text
                    style={[
                      s.h3,
                      { flex: 1, textAlign: 'right', fontSize: 13 },
                    ]}
                  >
                    {time}
                  </Text>
                </View>
              ))
            )}
          </Card>
          <Card>
            <Text style={s.h3}>Dress Code · Smart Casual</Text>
            <View style={[s.row, { alignItems: 'stretch' }]}>
              <View
                style={[
                  s.card,
                  {
                    flex: 1,
                    padding: 12,
                    borderColor: '#44d27b44',
                    backgroundColor: '#44d27b0a',
                  },
                ]}
              >
                <Text style={[s.label, { color: colors.green }]}>WELCOME</Text>
                <Text style={s.body}>
                  Collared shirts, smart jeans, dresses, clean trainers,
                  tailored jackets
                </Text>
              </View>
              <View
                style={[
                  s.card,
                  {
                    flex: 1,
                    padding: 12,
                    borderColor: '#ff575744',
                    backgroundColor: '#ff57570a',
                  },
                ]}
              >
                <Text style={[s.label, { color: '#ff8585' }]}>
                  NOT PERMITTED
                </Text>
                <Text style={s.body}>
                  Sportswear, football shirts, caps, beachwear, work boots
                </Text>
              </View>
            </View>
          </Card>
          <Card>
            <Text style={s.h3}>Entry Requirements</Text>
            {requirements.map(([title, body]) => (
              <View key={title} style={[s.row, { alignItems: 'flex-start' }]}>
                <Icon name="check" color={colors.lightBlue} size={18} />
                <View style={[s.grow, { gap: 4 }]}>
                  <Text style={s.h3}>{title}</Text>
                  <Text style={s.body}>{body}</Text>
                </View>
              </View>
            ))}
          </Card>
          <Card>
            <Text style={s.h3}>Attending a Tasting Session</Text>
            {visiting.map(([title, body], i) => (
              <View key={title} style={[s.row, { alignItems: 'flex-start' }]}>
                <Badge text={String(i + 1)} />
                <View style={[s.grow, { gap: 4 }]}>
                  <Text style={s.h3}>{title}</Text>
                  <Text style={s.body}>{body}</Text>
                </View>
              </View>
            ))}
          </Card>
          <Card>
            <Text style={s.h3}>Frequently Asked Questions</Text>
            {faqs.map(([q, a], i) => (
              <Pressable
                key={q}
                accessibilityRole="button"
                accessibilityState={{ expanded: expanded.includes(i) }}
                onPress={() =>
                  setExpanded(
                    expanded.includes(i)
                      ? expanded.filter(x => x !== i)
                      : [...expanded, i],
                  )
                }
                style={{
                  gap: 10,
                  paddingVertical: 12,
                  borderTopWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <View style={s.between}>
                  <Text style={[s.h3, s.grow, { fontSize: 14 }]}>{q}</Text>
                  <Icon
                    name={expanded.includes(i) ? 'minus' : 'plus'}
                    size={17}
                  />
                </View>
                {expanded.includes(i) && <Text style={s.body}>{a}</Text>}
              </Pressable>
            ))}
          </Card>
          <Card>
            <View style={s.row}>
              <Icon name="pin" color={colors.lightBlue} />
              <View style={s.grow}>
                <Text style={s.h3}>Flavour House, Level 1</Text>
                <Text style={s.body}>
                  Grosvenor Flavour House · lift or stairs from the main entrance
                </Text>
              </View>
            </View>
          </Card>
        </>
      )}
      <Button
        secondary
        title="My Requests"
        icon="calendar"
        onPress={() => nav.navigate('Activity')}
      />
    </Screen>
  );
}
export function ServiceDetail({
  route,
}: NativeStackScreenProps<RootParams, 'Service'>) {
  const service = services.find(x => x.id === route.params.id)!;
  const [option, setOption] = useState(0);
  const [open, setOpen] = useState(false);
  const min = Number(service.guests.match(/\d+/)?.[0] ?? 1);
  return (
    <Screen
      footer={
        <Button
          title="Enquire at the Venue Desk"
          onPress={() => setOpen(true)}
        />
      }
    >
      <ImageBackground
        source={images['flavour-house-entrance']}
        style={{ height: 280, margin: -16, marginBottom: 8, padding: 16 }}
      >
        <BackHeader label="Tasting Service" />
      </ImageBackground>
      <Badge text={service.category} />
      <Text style={s.title}>{service.name}</Text>
      <Text style={s.body}>{service.description}</Text>
      <AdaptiveRow>
        <Stat label="Guests" value={service.guests} />
        <Stat label="Duration" value={service.duration} />
        <Stat label="Price" value={service.price} />
      </AdaptiveRow>
      <Text style={s.h2}>What's Included</Text>
      <Card>
        {service.included.filter(Boolean).map(line => (
          <View key={line} style={s.row}>
            <Icon name="check" size={18} color={colors.lightBlue} />
            <Text style={[s.body, s.grow]}>{line}</Text>
          </View>
        ))}
      </Card>
      <Text style={s.h2}>Available Arrangements</Text>
      {service.options.map((p, i) => (
        <Pressable
          key={p.name}
          onPress={() => setOption(i)}
          accessibilityRole="radio"
          accessibilityState={{ checked: option === i }}
        >
          <Card
            style={{
              borderColor: option === i ? colors.blue : colors.border,
              backgroundColor: option === i ? '#182751' : undefined,
            }}
          >
            <View style={s.between}>
              <Text style={[s.h3, s.grow]}>
                {option === i ? '◉' : '○'} {p.name}
              </Text>
              <Text style={s.h3}>{money(p.price)}</Text>
            </View>
            <Text style={s.body}>{p.detail}</Text>
          </Card>
        </Pressable>
      ))}
      {open && (
        <RequestSheet
          service={service}
          visible
          onClose={() => setOpen(false)}
          initialGuests={min}
          initialOption={option}
        />
      )}
    </Screen>
  );
}
