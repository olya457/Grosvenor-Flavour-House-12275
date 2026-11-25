import catalog from './catalog.json';
export const { beers, snacks, events, services } = catalog;
const basics = [
  {
    id: 'guide-five',
    name: 'The Five S Method',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    description:
      'Professional tasters follow the same five steps for every beer. Repeating the routine trains your senses and makes it far easier to compare beers fairly across a tasting flight.',
    diagram: 'See · Swirl · Sniff · Sip · Savour',
    steps: [
      {
        title: 'See',
        text: 'Hold the glass against a white napkin. Note colour, clarity and how long the head lasts.',
      },
      {
        title: 'Swirl',
        text: 'Rotate the glass gently to release aromas and refresh the foam.',
      },
      {
        title: 'Sniff',
        text: 'Take two short sniffs, then one long one. Close your eyes to focus.',
      },
      {
        title: 'Sip & Savour',
        text: 'Let the beer coat your whole tongue, swallow, then exhale through your nose and note the finish.',
      },
    ],
    tips: [
      'Taste lighter, less bitter beers before stronger, hoppier ones.',
      'Cleanse your palate with water and a plain cracker between pours.',
    ],
  },
  {
    id: 'guide-colour',
    name: 'Reading Colour & Clarity',
    category: 'Appearance',
    difficulty: 'Beginner',
    description:
      'Colour comes almost entirely from malt. Learning the SRM scale lets you anticipate whether a beer will taste of bread, caramel, chocolate or roasted coffee before it reaches your lips.',
    diagram: 'SRM COLOUR SCALE',
    steps: [
      {
        title: 'Use natural light',
        text: 'Hold the glass at arm’s length in front of daylight or a white surface.',
      },
      {
        title: 'Judge the hue',
        text: 'Match it to the scale: straw, gold, amber, copper, brown or black.',
      },
      {
        title: 'Check clarity',
        text: 'Brilliant, hazy or opaque? Haze can signal wheat, yeast or dry hopping.',
      },
      {
        title: 'Watch the head',
        text: 'Note foam colour, bubble size and how long it lasts — a sign of protein and freshness.',
      },
    ],
    tips: [
      'Compare two glasses side by side — differences are far easier to spot.',
      'Darker does not mean stronger: a stout can be lower in alcohol than a pale tripel.',
    ],
  },
];
export const guides = [...basics, ...catalog.guides];
export type Beer = (typeof beers)[number];
export type Snack = (typeof snacks)[number];
export type TastingEvent = (typeof events)[number];
export type Service = (typeof services)[number];
export type Guide = (typeof guides)[number];
export const money = (value: number) => `£${value.toFixed(2)}`;
