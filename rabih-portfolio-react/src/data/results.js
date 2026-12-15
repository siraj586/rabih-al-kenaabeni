// PLACEHOLDER numbers: replace with the real ones once the client sends them.
export const STATS = [
  { id: 'traders', value: 1200, prefix: '', suffix: '+', label: 'Traders registered' },
  { id: 'deposits', value: 2.5, decimals: 1, prefix: '$', suffix: 'M+', label: 'Total deposits' },
  { id: 'community', value: 5000, prefix: '', suffix: '+', label: 'Community members' },
  { id: 'years', value: 3, prefix: '', suffix: '+', label: 'Years of experience' }
];

// PLACEHOLDER images: the same sample image repeated. Put real screenshots in
// /public/results/ and change `src` per item (e.g. '/results/trade-1.jpg').
const SAMPLE = '/placeholder-trade.svg';

// size: 'lg' | 'md' | 'sm' controls how big each image shows in the grid.
const SIZES = ['lg', 'sm', 'md', 'md', 'lg', 'sm'];

export const TRADE_IMAGES = SIZES.map((size, i) => ({
  id: i + 1,
  src: SAMPLE,
  size,
  alt: `Winning trade example ${i + 1}`
}));
