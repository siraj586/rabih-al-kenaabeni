import { useMemo, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

ensureGsap();

function generateCandles({ count, width, gap, startX }) {
  let price = 50;
  const chartHeight = 500;
  const baseY = 560;
  const candles = [];

  for (let i = 0; i < count; i++) {
    const open = price;
    const change = (Math.random() - 0.45) * 20;
    const close = Math.max(14, Math.min(88, open + change));
    const high = Math.max(open, close) + 2 + Math.random() * 6;
    const low = Math.min(open, close) - 2 - Math.random() * 6;
    price = close;

    const x = startX + i * (width + gap);
    const yOpen = baseY - (open / 100) * chartHeight;
    const yClose = baseY - (close / 100) * chartHeight;
    const yHigh = baseY - (high / 100) * chartHeight;
    const yLow = baseY - (low / 100) * chartHeight;

    const bodyTop = Math.min(yOpen, yClose);
    const bodyHeight = Math.max(6, Math.abs(yClose - yOpen));
    const color = close >= open ? '#d4af37' : '#0a0a0a';

    candles.push({ id: i, x, yHigh, yLow, bodyTop, bodyHeight, color, width });
  }
  return candles;
}

// Phones are tall and narrow, so the wide chart above would be cropped to a few
// candles in the middle. This one climbs from the bottom left to the top right
// and always crosses the whole screen.
// 1 = gold candle (price up), 0 = black candle (price down). The order is fixed so
// both colours always show; only the sizes are random.
const TALL_PATTERN = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1];
const TALL = { width: 13, gap: 10, startX: 5, bottomY: 800, topY: 110 };

function generateTallCandles({ width, gap, startX, bottomY, topY }) {
  const random = (min, max) => min + Math.random() * (max - min);
  const sizes = TALL_PATTERN.map((up) => (up ? random(0.6, 1.4) : random(22, 44)));
  const sum = (isUp) => sizes.reduce((total, size, i) => (TALL_PATTERN[i] === isUp ? total + size : total), 0);
  // Gold candles share the climb, plus whatever the black ones take back.
  const goldScale = (bottomY - topY + sum(0)) / sum(1);
  let yOpen = bottomY;

  return TALL_PATTERN.map((up, i) => {
    const yClose = up ? yOpen - sizes[i] * goldScale : yOpen + sizes[i];
    const bodyTop = Math.min(yOpen, yClose);
    const bodyHeight = Math.abs(yClose - yOpen);
    yOpen = yClose;

    return {
      id: i,
      x: startX + i * (width + gap),
      yHigh: bodyTop - random(8, 30),
      yLow: bodyTop + bodyHeight + random(8, 30),
      bodyTop,
      bodyHeight,
      color: up ? '#d4af37' : '#0a0a0a',
      width
    };
  });
}

const WIDE = { count: 50, width: 14, gap: 9, startX: 20 };

export default function HeroChart() {
  const scope = useRef(null);
  const isTall = useMediaQuery('(orientation: portrait)');
  const isTouch = useMediaQuery('(pointer: coarse)');
  const prefersReduced = usePrefersReducedMotion();

  const candles = useMemo(
    () => (isTall ? generateTallCandles(TALL) : generateCandles(WIDE)),
    [isTall]
  );

  useGSAP(() => {
    if (!scope.current) return;
    const candleEls = scope.current.querySelectorAll('.candle');
    const bodyEls = scope.current.querySelectorAll('.candle-body');

    if (prefersReduced) {
      gsap.set(candleEls, { opacity: 1 });
      return;
    }

    gsap.fromTo(
      scope.current,
      { opacity: 0 },
      { opacity: 0.45, duration: 1.2, ease: 'power2.out' }
    );

    const lastEight = Array.from(candleEls).slice(-8);
    gsap.set(lastEight, { x: 120 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(candleEls, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: { each: isTall ? 0.04 : 0.025, from: 'start' }
    }, 0);

    tl.from(bodyEls, {
      scaleY: 0,
      transformOrigin: '50% 100%',
      duration: 0.6,
      stagger: { each: isTall ? 0.04 : 0.025, from: 'start' }
    }, 0.1);

    tl.to(lastEight, {
      x: 0,
      duration: 1,
      stagger: 0.08,
      ease: 'power2.out'
    }, 0.3);

    if (!isTouch) {
      tl.eventCallback('onComplete', () => {
        const active = Array.from(candleEls).slice(-10);
        active.forEach((el, i) => {
          gsap.to(el, {
            y: gsap.utils.random(-3, 3),
            duration: gsap.utils.random(2, 4),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.15
          });
        });
      });
    }

  }, { scope, dependencies: [candles, isTall, isTouch, prefersReduced] });

  return (
    <div ref={scope} className="hero-chart" aria-hidden="true">
      <svg
        viewBox={isTall ? '0 0 390 844' : '0 0 1200 600'}
        preserveAspectRatio="xMidYMid slice"
        style={isTall
          ? { width: '100%', height: '100%' }
          : { width: '100%', height: '125%', transform: 'translateY(-10%)' }}
      >
        {candles.map((c) => (
          <g key={c.id} className="candle">
            <line
              x1={c.x + c.width / 2}
              x2={c.x + c.width / 2}
              y1={c.yHigh}
              y2={c.yLow}
              stroke="#d4af37"
              strokeWidth={2}
              strokeLinecap="round"
            />
            <rect
              className="candle-body"
              x={c.x}
              y={c.bodyTop}
              width={c.width}
              height={c.bodyHeight}
              fill={c.color}
              stroke="#d4af37"
              strokeWidth={1.5}
              rx={2}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}