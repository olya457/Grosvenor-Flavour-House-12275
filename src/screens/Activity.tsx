import React from 'react';
import { Alert, Share, Text } from 'react-native';
import { useApp } from '../store/AppStore';
import { styles as s } from '../theme';
import {
  BackHeader,
  Button,
  Card,
  Empty,
  Header,
  Rows,
  Screen,
} from '../components/ui';
import { events, money } from '../data';
import { addToCalendar } from '../utils/calendar';
export function Activity() {
  const store = useApp();
  return (
    <Screen>
      <BackHeader label="On this device" />
      <Header title="My Requests" />
      <Text style={s.body}>
        Bring your request to the Venue Desk for confirmation.
      </Text>
      {!store.records.length ? (
        <Empty
          title="No requests yet"
          text="Save an event or tasting service request to find it here."
        />
      ) : (
        store.records.map(r => (
          <Card key={r.id}>
            <Text style={s.label}>
              {r.kind === 'event' ? 'TASTING EVENT' : 'TASTING SERVICE'}
            </Text>
            <Text style={s.h2}>{r.name}</Text>
            <Text selectable style={s.body}>
              {r.id}
            </Text>
            <Rows
              rows={[
                ['Date', r.date],
                ['Time', r.time],
                ['Guests', String(r.guests)],
                ['Preference', r.option],
                ['Estimated total', money(r.total)],
              ]}
            />
            {r.kind === 'event' && (
              <Button
                title="Add to Calendar"
                secondary
                icon="calendar"
                onPress={async () => {
                  const event = events.find(item => item.id === r.itemId);
                  if (!event) return;
                  try {
                    await addToCalendar(event, r);
                  } catch {
                    Alert.alert(
                      'Calendar unavailable',
                      'Please check your calendar app and try again.',
                    );
                  }
                }}
              />
            )}
            <Button
              title="Share Request"
              secondary
              onPress={() => {
                Share.share({
                  message: `${r.name}\nRequest: ${r.id}\n${r.date} · ${
                    r.time
                  }\n${r.guests} guests · ${r.option}\nEstimated total: ${money(
                    r.total,
                  )}\nTo be confirmed at the Venue Desk.`,
                }).catch(() =>
                  Alert.alert('Unable to share', 'Please try again.'),
                );
              }}
            />
            <Button
              title="Delete Request"
              secondary
              onPress={() =>
                Alert.alert(
                  'Delete request?',
                  'This removes the saved request from this device. It does not cancel any arrangements made with the venue.',
                  [
                    { text: 'Keep', style: 'cancel' },
                    {
                      text: 'Delete',
                      style: 'destructive',
                      onPress: () => {
                        store.removeRecord(r.id).catch(() => {});
                      },
                    },
                  ],
                )
              }
            />
          </Card>
        ))
      )}
    </Screen>
  );
}
