import { useMemo, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { newYearNumber } from '../../lib/season';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

const ROWS = 6;
const CANDLE_W = 14;
const TOP_Y = 92;
const ROW_GAP = 44;

// Fixed "random" so the tree looks the same on every visit.
const bodyHeight = (row, col) => 16 + ((row * 7 + col * 13) % 5) * 4;

function buildTree() {
  const candles = [];
  const lights = [];
  for (let row = 0; row < ROWS; row++) {
    const count = row + 1;
    const spread = row * 42; // row width grows as we go down: a triangle
    const y = TOP_Y + row * ROW_GAP;
    for (let col = 0; col < count; col++) {
      const cx = 150 + (count === 1 ? 0 : -spread / 2 + (spread / (count - 1)) * col);
      const h = bodyHeight(row, col);
      candles.push({
        id: `${row}-${col}`,
        row,
        x: cx - CANDLE_W / 2,
        cx,
        top: y - h / 2,
        h,
        wickTop: y - h / 2 - 7,
        wickBottom: y + h / 2 + 7,
        bull: (row + col) % 2 === 0
      });
      // A small light between this candle and the next one.
      if (col < count - 1) {
        lights.push({ id: `l-${row}-${col}`, x: cx + spread / (count - 1) / 2, y: y + 14 + (col % 2) * 6, i: lights.length });
      }
    }
  }
  return { candles, lights };
}

// A Christmas tree made of candlesticks, with a gold star on top.
export default function CandleTree({ season }) {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { candles, lights } = useMemo(buildTree, []);
  const { t } = useLanguage();
  const caption = season === 'newyear' ? t('season.treeNewYear', { year: newYearNumber() }) : t('season.treeMerry');

  useGSAP(() => {
    if (prefersReduced) return;
    const q = gsap.utils.selector(scope);
    const tl = gsap.timeline({ delay: 0.5, defaults: { ease: 'power3.out' } });
    // Grow the candles from the bottom row up, like a chart printing.
    tl.from(q('.tree-candle'), {
      scaleY: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.5,
      stagger: { each: 0.05, from: 'end' }
    })
      .from(q('.tree-trunk'), { scaleY: 0, transformOrigin: '50% 0%', duration: 0.4 }, 0)
      .from(q('.tree-star'), { scale: 0, rotate: -180, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(2)' }, '-=0.2')
      .from(q('.tree-light'), { opacity: 0, duration: 0.4, stagger: 0.03 }, '-=0.4')
      .from(q('.tree-caption'), { y: 12, opacity: 0, duration: 0.6 }, '-=0.3');
  }, { scope, dependencies: [prefersReduced] });

  return (
    <figure className="candle-tree" ref={scope} aria-label={t('season.treeAria', { caption })}>
      <svg viewBox="0 0 300 400" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="tree-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d4af37" stopOpacity=".28" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="150" cy="230" rx="150" ry="170" fill="url(#tree-glow)" />

        <g className="tree-trunk">
          <line x1="150" y1="335" x2="150" y2="385" stroke="#d4af37" strokeWidth="2" />
          <rect x="138" y="345" width="24" height="30" rx="2" fill="#0a0a0a" stroke="#d4af37" strokeWidth="2" />
        </g>

        {candles.map((c) => (
          <g key={c.id} className="tree-candle">
            <line x1={c.cx} x2={c.cx} y1={c.wickTop} y2={c.wickBottom} stroke="#d4af37" strokeWidth="2" strokeLinecap="round" />
            <rect
              x={c.x} y={c.top} width={CANDLE_W} height={c.h} rx="2"
              fill={c.bull ? '#d4af37' : '#0a0a0a'}
              stroke="#d4af37" strokeWidth="2"
            />
          </g>
        ))}

        {lights.map((l) => (
          <circle key={l.id} className={`tree-light tree-light-${l.i % 3}`} cx={l.x} cy={l.y} r="3.2" style={{ '--i': l.i }} />
        ))}

        <g className="tree-star">
          <path transform="translate(0 -14)"
            d="M150 30l8.8 18 19.8 2.9-14.3 14 3.4 19.7L150 75.3l-17.7 9.3 3.4-19.7-14.3-14 19.8-2.9z"
            fill="#d4af37" stroke="#fff4d6" strokeWidth="1.5" strokeLinejoin="round"
          />
        </g>
      </svg>
      <figcaption className="tree-caption">{caption}</figcaption>
    </figure>
  );
}
