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

// PLACEHOLDER images: the same sample image repeated. Put real screenshots in
// /public/results/ and change `src` per item (e.g. '/results/trade-1.jpg').
const SAMPLE = '/placeholder-trade.svg';

// size: 'lg' | 'md' | 'sm' controls how big each image shows in the grid.
const SIZES = ['lg', 'sm', 'md', 'md', 'lg', 'sm'];

export const TRADE_IMAGES = SIZES.map((size, i) => ({
  id: i + 1,
  src: SAMPLE,
  size
}));
