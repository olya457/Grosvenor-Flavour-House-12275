import React, { useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { addToCalendar } from '../utils/calendar';
import { Service, TastingEvent, money } from '../data';
import { RequestRecord, useApp } from '../store/AppStore';
import { colors, styles as s } from '../theme';
import { Button, Card, Counter, IconButton, Rows, Segments, Sheet } from './ui';
import { reference, validDate } from '../utils/requests';
export function RequestSheet({
  event,
  service,
  visible,
  onClose,
  initialGuests = 1,
  initialOption = 0,
}: {
  event?: TastingEvent;
  service?: Service;
  visible: boolean;
  onClose: () => void;
  initialGuests?: number;
  initialOption?: number;
}) {
  const store = useApp();
  const [guests, setGuests] = useState(initialGuests);
  const [option, setOption] = useState(initialOption);
  const [seating, setSeating] = useState(0);
  const [period, setPeriod] = useState(1);
  const [date, setDate] = useState('');
  const [busy, setBusy] = useState(false);
  const [record, setRecord] = useState<RequestRecord | null>(null);
  const [error, setError] = useState('');
  const selection = service?.options[option];
  const bounds = service?.guests.match(/\d+/g)?.map(Number) ?? [1, 99];
  const max = event
    ? Math.max(0, event.capacity - event.booked)
    : Number(
        selection?.detail.match(/(?:Up to )?(\d+) guests/)?.[1] ??
          bounds[1] ??
          bounds[0],
      );
  const min = event ? 1 : bounds[0];
  const total = event ? event.price * guests : selection?.price ?? 0;
  const submit = async () => {
    if (!event && !validDate(date)) {
      setError('Enter a valid future date in YYYY-MM-DD format.');
      return;
    }
    if (guests < min || guests > max) {
      setError(`Please select ${min}–${max} guests.`);
      return;
    }
    setBusy(true);
    const next: RequestRecord = {
      id: reference(),
      kind: event ? 'event' : 'service',
      itemId: (event ?? service)!.id,
      name: (event ?? service)!.name,
      guests,
      date: event?.date ?? date,
      time: event?.time ?? (period ? 'Evening' : 'Afternoon'),
      option: event ? (seating ? 'Bar counter' : 'Table') : selection!.name,
      total,
      createdAt: new Date().toISOString(),
    };
    try {
      await store.saveRecord(next);
      setRecord(next);
    } catch {
    } finally {
      setBusy(false);
    }
  };
  return (
    <Sheet visible={visible} onClose={onClose}>
      {record ? (
        <>
          <View style={[s.center, { gap: 14, paddingTop: 14 }]}>
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 40,
                backgroundColor: colors.green,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontSize: 36 }}>✓</Text>
            </View>
            <Text style={s.h2}>Request Saved</Text>
            <Text style={[s.body, { textAlign: 'center' }]}>
              Show this request at the Venue Desk to confirm availability and
              pricing. Your seats are not reserved until the venue confirms.
            </Text>
          </View>
          <Card
            style={{
              borderStyle: 'dashed',
              borderColor: '#9dc99a77',
              backgroundColor: '#669a5530',
            }}
          >
            <Text style={[s.label, { textAlign: 'center' }]}>
              YOUR REQUEST REFERENCE
            </Text>
            <Text
              selectable
              style={[
                s.h2,
                { textAlign: 'center', letterSpacing: 2, fontSize: 20 },
              ]}
            >
              {record.id}
            </Text>
          </Card>
          <Rows
            rows={[
              [event ? 'Event' : 'Service', record.name],
              ['Date', record.date],
              ['Time', record.time],
              ['Guests', String(record.guests)],
              ['Preference', record.option],
              ['Estimated total', money(record.total)],
            ]}
          />
          {event && (
            <Button
              title="Add to Calendar"
              secondary
              icon="calendar"
              onPress={async () => {
                try {
                  await addToCalendar(event, record);
                } catch {
                  Alert.alert(
                    'Calendar unavailable',
                    'Please enable calendar access in Settings, or add this event to your calendar manually.',
                  );
                }
              }}
            />
          )}
          <Button title="Done" onPress={onClose} />
        </>
      ) : (
        <>
          <View style={s.between}>
            <View style={s.grow}>
              <Text style={s.h2}>
                {event ? 'Reserve Your Seats' : 'Make an Enquiry'}
              </Text>
              <Text style={s.muted}>
                Confirm your request at the Venue Desk
              </Text>
            </View>
            <IconButton name="close" label="Close request" onPress={onClose} />
          </View>
          <Card>
            <Text style={s.h3}>{(event ?? service)?.name}</Text>
            {event && (
              <Text style={s.muted}>
                {event.date} · {event.time} · {event.duration}
              </Text>
            )}
          </Card>
          {service && (
            <>
              <Text style={s.h3}>Package</Text>
              {service.options.map((p, i) => (
                <Button
                  key={p.name}
                  secondary={option !== i}
                  title={`${p.name} · ${money(p.price)}`}
                  onPress={() => {
                    setOption(i);
                    const limit = Number(
                      p.detail.match(/(?:Up to )?(\d+) guests/)?.[1] ?? max,
                    );
                    setGuests(Math.min(Math.max(guests, min), limit));
                  }}
                />
              ))}
              <Text style={s.h3}>Preferred date</Text>
              <TextInput
                accessibilityLabel="Preferred date, YYYY-MM-DD"
                value={date}
                onChangeText={value => {
                  setDate(value);
                  setError('');
                }}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={colors.muted}
                style={s.input}
                keyboardType="numbers-and-punctuation"
                maxLength={10}
              />
              <Segments
                items={['Afternoon', 'Evening']}
                value={period}
                onChange={setPeriod}
              />
            </>
          )}
          <View style={s.between}>
            <View>
              <Text style={s.h3}>Guests</Text>
              <Text style={s.muted}>
                {event
                  ? `${max} places in the programme`
                  : `${min}–${max} guests`}
              </Text>
            </View>
            <Counter value={guests} min={min} max={max} onChange={setGuests} />
          </View>
          {event && (
            <>
              <Text style={s.h3}>Seating preference</Text>
              <Segments
                items={['Table', 'Bar counter']}
                value={seating}
                onChange={setSeating}
              />
            </>
          )}
          <Rows
            rows={[
              [
                event ? `${money(event.price)} × ${guests} guests` : 'Package',
                money(total),
              ],
              ['Booking fee', money(0)],
              ['Estimated total', money(total)],
            ]}
          />
          <Text style={s.muted}>
            Payment and availability are confirmed by the Venue Desk. All guests
            must be 18+ with valid photo ID.
          </Text>
          {!!error && <Text style={{ color: colors.pink }}>{error}</Text>}
          <Button
            disabled={busy || max < min}
            title={
              busy
                ? 'Saving…'
                : event
                ? `Save Request · ${money(total)}`
                : 'Save Enquiry'
            }
            onPress={submit}
          />
        </>
      )}
    </Sheet>
  );
}
