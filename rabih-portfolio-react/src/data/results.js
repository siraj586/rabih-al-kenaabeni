// Numbers from Rabih. Labels: 'stats.<id>' in translations.js.
export const STATS = [
  { id: 'clients', value: 557, suffix: '' },
  { id: 'activeTraders', value: 295, suffix: '' },
  { id: 'countries', value: 10, suffix: '+' },
  { id: 'experience', value: 5, suffix: '+' },
  { id: 'liveSessions', value: 200, suffix: '+' },
  { id: 'communityMembers', value: 2000, suffix: '+' }
];

// Real trade screenshots. Put the files in /public/results/ and list them here, for example:
//   const TRADE_FILES = ['/results/trade-1.jpg', '/results/trade-2.jpg'];
// While the list is empty, the "Trades from the community" part stays hidden.
const TRADE_FILES = [];

// size: 'lg' | 'md' | 'sm' controls how big each image shows in the grid.
const SIZES = ['lg', 'sm', 'md', 'md', 'lg', 'sm'];

export const TRADE_IMAGES = TRADE_FILES.map((src, i) => ({
  id: i + 1,
  src,
  size: SIZES[i % SIZES.length]
}));
