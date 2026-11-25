export type LearningResource = {
  id: string;
  title: string;
  publisher: string;
  kind: 'Article' | 'Video';
  topic: string;
  description: string;
  url: string;
};
export const learningResources: LearningResource[] = [
  {
    id: 'pairing-guide',
    title: 'Beer and Food Pairing Guide',
    publisher: 'CraftBeer.com',
    kind: 'Article',
    topic: 'Pairing',
    description:
      'Explore how food ingredients interact with crisp, malty, roasted, hoppy, fruity and sour beer flavours.',
    url: 'https://www.craftbeer.com/tasting-tools/beer-food-chart',
  },
  {
    id: 'tasting-worksheets',
    title: 'Interactive Beer Tasting Worksheets',
    publisher: 'CraftBeer.com',
    kind: 'Article',
    topic: 'Tasting',
    description:
      'Practise complement, contrast and palate-cleansing interactions with downloadable tasting worksheets.',
    url: 'https://www.craftbeer.com/educational-resources/interactive-tasting-worksheets',
  },
  {
    id: 'flavour-triangle',
    title: 'The CraftBeer.com Flavor Triangle',
    publisher: 'CraftBeer.com',
    kind: 'Article',
    topic: 'Flavour',
    description:
      'A visual starting point for thinking about the flavours you want to highlight when pairing beer and food.',
    url: 'https://www.craftbeer.com/tasting-tools/craftbeer-com-flavor-triangle',
  },
  {
    id: 'pairing-worksheet',
    title: 'Beer and Food Pairing Worksheet',
    publisher: 'Brewers Association',
    kind: 'Article',
    topic: 'Pairing',
    description:
      'A structured worksheet for recording and comparing your own impressions of a food pairing.',
    url: 'https://www.brewersassociation.org/educational-publications/beer-and-food-pairing-worksheet/',
  },
  {
    id: 'tasting-together',
    title: 'Tasting Together with a Master Cicerone',
    publisher: 'Cicerone Certification Program',
    kind: 'Video',
    topic: 'Beer Styles',
    description:
      'An archive of English-language guided video sessions covering beer styles, brewing, flavour and food pairings. Choose a session on the publisher’s page.',
    url: 'https://www.cicerone.org/us-en/blog/tasting-together',
  },
  {
    id: 'ipa-blue-cheese',
    title: 'Pairing American IPA & Blue Cheese',
    publisher: 'Cicerone Certification Program',
    kind: 'Video',
    topic: 'Pairing',
    description:
      'Explore a guided beer-and-cheese pairing with a Master Cicerone in this English-language video.',
    url: 'https://www.youtube.com/watch?v=65kKz5JlSFI',
  },
];
export function filterResources(query: string, kind: string, topic: string) {
  const q = query.trim().toLowerCase();
  return learningResources.filter(
    r =>
      (kind === 'All' || r.kind === kind) &&
      (topic === 'All' || r.topic === topic) &&
      `${r.title} ${r.publisher} ${r.description} ${r.topic}`
        .toLowerCase()
        .includes(q),
  );
}
