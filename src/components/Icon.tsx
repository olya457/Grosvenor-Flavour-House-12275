import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
export type IconName =
  | 'calendar'
  | 'beer'
  | 'compare'
  | 'book'
  | 'pin'
  | 'heart'
  | 'back'
  | 'arrow'
  | 'close'
  | 'check'
  | 'search'
  | 'clock'
  | 'chevron'
  | 'plus'
  | 'minus'
  | 'info';
const paths: Partial<Record<IconName, string>> = {
  calendar: 'M7 2v4M17 2v4M3 9h18',
  beer: 'M7 3h10l-2 18H9L7 3M8 8h8',
  compare: 'M5 20V10M12 20V4M19 20V13',
  book: 'M12 5v16M12 5C8 2 4 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-2-10 1',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0',
  heart:
    'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8',
  back: 'm14 6-6 6 6 6',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  close: 'm6 6 12 12M6 18 18 6',
  check: 'm5 12 4 4L19 6',
  search: 'm16 16 5 5',
  clock: 'M12 6v6l4 2',
  chevron: 'm9 5 7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  info: 'M12 11v6M12 7h.01',
};
export function Icon({
  name,
  size = 22,
  color = '#d0ddcb',
  filled = false,
}: {
  name: IconName;
  size?: number;
  color?: string;
  filled?: boolean;
}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'calendar' && (
        <Rect x={3} y={4} width={18} height={17} rx={3} />
      )}
      {['clock', 'info'].includes(name) && <Circle cx={12} cy={12} r={9} />}
      {name === 'search' && <Circle cx={10} cy={10} r={7} />}
      {name === 'pin' && <Circle cx={12} cy={10} r={3} />}
      <Path d={paths[name]} />
    </Svg>
  );
}
