import { TastingEvent } from '../data';
export function reference() {
  return `FH-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;
}
export function eventStart(event: TastingEvent) {
  const [hour, minute] = event.time.split(':').map(Number);
  const parts = event.date.split(' ');
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const year = Number(parts[3]);
  const month = months.indexOf(parts[2]);
  const day = Number(parts[1]);
  const approximate = new Date(Date.UTC(year, month, day, hour, minute));
  const london = new Date(
    approximate.toLocaleString('en-US', { timeZone: 'Europe/London' }),
  );
  const utc = new Date(
    approximate.toLocaleString('en-US', { timeZone: 'UTC' }),
  );
  return new Date(approximate.getTime() - (london.getTime() - utc.getTime()));
}
export function durationMinutes(value: string) {
  const hours = Number(value.match(/(\d+)h/)?.[1] ?? 0);
  const minutes = Number(value.match(/(\d+)m/)?.[1] ?? 0);
  return hours * 60 + minutes;
}
export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T12:00:00Z');
  return (
    !Number.isNaN(d.getTime()) &&
    d.toISOString().slice(0, 10) === value &&
    value >= new Date().toLocaleDateString('en-CA')
  );
}
