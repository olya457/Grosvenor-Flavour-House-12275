import { NativeModules } from 'react-native';
import { TastingEvent } from '../data';
import { RequestRecord } from '../store/AppStore';
import { durationMinutes, eventStart } from './requests';
export async function addToCalendar(
  event: TastingEvent,
  record: RequestRecord,
) {
  const start = eventStart(event).getTime();
  const composer = NativeModules.CalendarComposer;
  if (!composer) throw new Error('Calendar is unavailable');
  return composer.present({
    title: event.name,
    start,
    end: start + durationMinutes(event.duration) * 60000,
    location: event.location,
    notes: `Request ${record.id}. Confirm attendance with the venue. ${record.guests} guests.`,
  });
}
