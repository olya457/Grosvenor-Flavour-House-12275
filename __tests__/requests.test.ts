import { durationMinutes, eventStart, validDate } from '../src/utils/requests';
import { events } from '../src/data';
test('uses venue time rather than the device time zone', () => {
  expect(eventStart(events[0]).toISOString()).toBe('2026-12-04T19:30:00.000Z');
  const spring = events.find(e => e.date === 'Sat 10 Apr 2027')!;
  expect(eventStart(spring).toISOString()).toBe('2027-04-10T17:00:00.000Z');
});
test('parses event duration for calendar end times', () => {
  expect(durationMinutes('2h 30m')).toBe(150);
  expect(durationMinutes('2h')).toBe(120);
  expect(durationMinutes('45m')).toBe(45);
});
test('rejects missing, past and impossible enquiry dates', () => {
  jest.useFakeTimers().setSystemTime(new Date('2026-11-25T12:00:00Z'));
  expect(validDate('')).toBe(false);
  expect(validDate('2026-02-30')).toBe(false);
  expect(validDate('2026-11-24')).toBe(false);
  expect(validDate('2027-02-30')).toBe(false);
  expect(validDate('2026-12-12')).toBe(true);
  jest.useRealTimers();
});
