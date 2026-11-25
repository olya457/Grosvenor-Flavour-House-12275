import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import LinearGradient from '../components/Gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { guides, Guide } from '../data';
import { RootParams, Navigation } from '../navigation/types';
import { styles as s, colors } from '../theme';
import { ResponsiveGrid, AdaptiveRow } from '../components/Responsive';
import {
  BackHeader,
  Badge,
  Button,
  Card,
  Chips,
  Header,
  Screen,
  Stat,
} from '../components/ui';
export function GuideArt({
  index = 0,
  large = false,
}: {
  index?: number;
  large?: boolean;
}) {
  return (
    <LinearGradient
      colors={['#16275d', '#070b1b']}
      style={{
        height: large ? 230 : 110,
        width: large ? '100%' : 96,
        borderRadius: 18,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          height: large ? 230 : 100,
          width: large ? 230 : 100,
          borderRadius: 140,
          borderWidth: large ? 24 : 12,
          borderColor: '#4678ed',
          position: 'absolute',
          right: large ? -25 : -32,
          top: index % 2 ? -30 : 20,
          transform: [{ rotate: `${index * 30}deg` }],
        }}
      />
      <View
        style={{
          height: large ? 116 : 60,
          width: large ? 116 : 60,
          borderRadius: 65,
          borderWidth: large ? 14 : 8,
          borderColor: '#7d9cdf80',
          position: 'absolute',
          right: large ? 32 : 10,
          top: large ? 95 : 70,
        }}
      />
      {!large && (
        <Text style={[s.title, { position: 'absolute', left: 12, bottom: 7 }]}>
          {String(index + 1).padStart(2, '0')}
        </Text>
      )}
    </LinearGradient>
  );
}
function readingTime(g: Guide) {
  return Math.max(
    3,
    Math.ceil(
      (g.description + g.diagram + g.steps.map(x => x.text).join(' ')).split(
        /\s+/,
      ).length / 100,
    ),
  );
}
export function Techniques() {
  const nav = useNavigation<Navigation>();
  const [filter, setFilter] = useState('All');
  return (
    <Screen>
      <Header title="Techniques" eyebrow="Taste like a cellarman" />
      <Card>
        <Text style={s.label}>WATCH & READ · ENGLISH</Text>
        <Text style={s.h2}>Explore beyond the glass</Text>
        <Text style={s.body}>
          Articles, guided tasting videos and food-pairing worksheets from beer
          educators.
        </Text>
        <Button
          title="Explore Articles & Videos"
          icon="arrow"
          onPress={() => nav.navigate('LearningLibrary')}
        />
      </Card>
      <Pressable onPress={() => nav.navigate('Guide', { id: guides[0].id })}>
        <Card style={{ padding: 0 }}>
          <GuideArt large />
          <View style={{ padding: 18, gap: 7, marginTop: -85 }}>
            <Text style={s.label}>FUNDAMENTALS · Beginner</Text>
            <Text style={s.h2}>The Five S Method</Text>
            <Text style={s.body}>
              A structured routine for every glass: See, Swirl, Sniff, Sip,
              Savour.
            </Text>
          </View>
        </Card>
      </Pressable>
      <AdaptiveRow>
        <Stat label="Practical guides" value={String(guides.length)} />
        <Stat
          label="Total reading"
          value={`${guides.reduce((n, g) => n + readingTime(g), 0)} min`}
        />
        <Stat label="Skill levels" value="3" />
      </AdaptiveRow>
      <Chips
        items={['All', ...new Set(guides.map(g => g.category))]}
        value={filter}
        onChange={setFilter}
      />
      <ResponsiveGrid>
        {guides
          .filter(g => filter === 'All' || g.category === filter)
          .map(g => (
            <Pressable
              key={g.id}
              onPress={() => nav.navigate('Guide', { id: g.id })}
            >
              <Card style={{ padding: 10 }}>
                <View style={[s.row, { alignItems: 'stretch' }]}>
                  <GuideArt index={guides.indexOf(g)} />
                  <View style={[s.grow, { gap: 5 }]}>
                    <Text style={s.label}>{g.category.toUpperCase()}</Text>
                    <Text style={s.h3}>{g.name}</Text>
                    <Text style={s.muted} numberOfLines={2}>
                      {g.description}
                    </Text>
                    <Text style={[s.muted, { marginTop: 'auto' }]}>
                      ● {g.difficulty} · {readingTime(g)} min read
                    </Text>
                  </View>
                </View>
              </Card>
            </Pressable>
          ))}
      </ResponsiveGrid>
    </Screen>
  );
}
export function GuideDetail({
  route,
  navigation,
}: NativeStackScreenProps<RootParams, 'Guide'>) {
  const guide = guides.find(g => g.id === route.params.id)!;
  const next = guides[(guides.indexOf(guide) + 1) % guides.length];
  return (
    <Screen>
      <BackHeader label="Technique Guide" />
      <GuideArt index={guides.indexOf(guide)} large />
      <View style={s.row}>
        <Badge text={guide.category} />
        <Text style={[s.pill, s.muted]}>● {guide.difficulty}</Text>
      </View>
      <Text style={s.title}>{guide.name}</Text>
      <Text style={s.body}>{guide.description}</Text>
      {guide.id === 'guide-five' ? (
        <Card>
          <Text style={s.label}>THE ROUTINE</Text>
          <View style={[s.row, { justifyContent: 'space-between', gap: 3 }]}>
            {['See', 'Swirl', 'Sniff', 'Sip', 'Savour'].map(t => (
              <View key={t} style={{ alignItems: 'center', gap: 9 }}>
                <LinearGradient
                  colors={['#354d80', '#182032']}
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 25,
                    borderWidth: 1,
                    borderColor: '#7396d9',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={s.h3}>S</Text>
                </LinearGradient>
                <Text style={s.muted}>{t}</Text>
              </View>
            ))}
          </View>
        </Card>
      ) : guide.id === 'guide-colour' ? (
        <Card>
          <Text style={s.label}>SRM COLOUR SCALE</Text>
          <View
            style={{
              flexDirection: 'row',
              overflow: 'hidden',
              borderRadius: 15,
            }}
          >
            {[
              '#f7e779',
              '#eec549',
              '#d88b24',
              '#ac5b16',
              '#73360f',
              '#3c1909',
              '#130602',
            ].map((c, i) => (
              <View
                key={c}
                style={{
                  flex: 1,
                  height: 60,
                  backgroundColor: c,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: i > 3 ? '#fff' : '#231600',
                    fontWeight: '700',
                  }}
                >
                  {[2, 4, 8, 13, 20, 30, 40][i]}
                </Text>
              </View>
            ))}
          </View>
          <Text style={s.muted}>
            Straw · Gold · Amber · Copper · Brown · Dark · Black
          </Text>
        </Card>
      ) : (
        !!guide.diagram && (
          <Card style={{ borderColor: '#4c83ff44' }}>
            <Text style={s.body}>{guide.diagram}</Text>
          </Card>
        )
      )}
      <Text style={s.h2}>Step by Step</Text>
      {guide.steps.map((step, i) => (
        <Card key={step.title}>
          <View style={[s.row, { alignItems: 'flex-start' }]}>
            <Badge text={String(i + 1)} />
            <View style={[s.grow, { gap: 6 }]}>
              <Text style={s.h3}>{step.title}</Text>
              <Text style={s.body}>{step.text}</Text>
            </View>
          </View>
        </Card>
      ))}
      <Card style={{ borderColor: '#ffb23e44' }}>
        <Text style={[s.h3, { color: colors.amber }]}>
          ☆ Try It at Your Next Tasting
        </Text>
        {guide.tips.map(t => (
          <Text key={t} style={s.body}>
            • {t}
          </Text>
        ))}
      </Card>
      <Button
        secondary
        title={`Next guide: ${next.name}`}
        icon="chevron"
        onPress={() => navigation.replace('Guide', { id: next.id })}
      />
    </Screen>
  );
}
