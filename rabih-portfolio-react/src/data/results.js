// 2026 numbers, taken from the TTMM landing page ("2026 Numbers" section).
// Labels: 'stats.<id>' in translations.js. `note: true` shows the small line
// under the label ('stats.<id>.note').
export const STATS_YEAR = 2026;
export const STATS = [
  { id: 'totalDeposits', value: 420217.29, decimals: 2, prefix: '$', suffix: '' },
  { id: 'netDeposits', value: 180848.92, decimals: 2, prefix: '$', suffix: '' },
  { id: 'volume', value: 68285.14, decimals: 2, prefix: '', suffix: '', note: true },
  { id: 'clients', value: 557, prefix: '', suffix: '' },
  { id: 'activeTraders', value: 295, prefix: '', suffix: '' },
  { id: 'ibPartners', value: 35, prefix: '', suffix: '', note: true }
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
