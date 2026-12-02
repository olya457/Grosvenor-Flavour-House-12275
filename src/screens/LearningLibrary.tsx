import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import {
  BackHeader,
  Header,
  Screen,
  Chips,
  Card,
  Badge,
  Button,
  Empty,
} from '../components/ui';
import { ResponsiveGrid } from '../components/Responsive';
import { filterResources, learningResources } from '../data/learning';
import { openResource } from '../utils/links';
import { styles as s, colors } from '../theme';
export function LearningLibrary() {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('All');
  const [topic, setTopic] = useState('All');
  const resources = filterResources(query, kind, topic);
  return (
    <Screen>
      <BackHeader label="Learn & Explore" />
      <Header
        title="Watch & Read"
        eyebrow="A little knowledge. More flavour."
      />
      <Text style={s.body}>
        English-language articles and videos from beer educators. Links open in
        your browser or video app and require an internet connection.
      </Text>
      <TextInput
        accessibilityLabel="Search learning resources"
        placeholder="Search flavour, styles, pairing…"
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
        style={s.input}
        autoCorrect={false}
      />
      <Chips
        items={['All', 'Article', 'Video']}
        value={kind}
        onChange={setKind}
      />
      <Chips
        items={['All', ...new Set(learningResources.map(r => r.topic))]}
        value={topic}
        onChange={setTopic}
      />
      <Text accessibilityLiveRegion="polite" style={s.muted}>
        {resources.length} resources · English
      </Text>
      {resources.length ? (
        <ResponsiveGrid>
          {resources.map(resource => (
            <Card key={resource.id} style={{ flexGrow: 1 }}>
              <View style={s.between}>
                <Badge
                  text={resource.kind}
                  color={resource.kind === 'Video' ? '#6a4ba6' : colors.primary}
                />
                <Text style={s.muted}>{resource.topic}</Text>
              </View>
              <Text style={s.h2}>{resource.title}</Text>
              <Text style={s.label}>{resource.publisher}</Text>
              <Text style={s.body}>{resource.description}</Text>
              <View style={{ marginTop: 'auto' }}>
                <Button
                  title={
                    resource.kind === 'Video'
                      ? 'Watch in English'
                      : 'Read Article'
                  }
                  icon="arrow"
                  onPress={() => {
                    openResource(resource);
                  }}
                />
              </View>
            </Card>
          ))}
        </ResponsiveGrid>
      ) : (
        <Empty
          title="No resources found"
          text="Try another topic or search term."
          action={
            <Button
              title="Clear Filters"
              onPress={() => {
                setQuery('');
                setKind('All');
                setTopic('All');
              }}
            />
          }
        />
      )}
    </Screen>
  );
}
