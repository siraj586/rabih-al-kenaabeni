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
    const color = close >= open ? '#d4af37' : '#ffffff';

    candles.push({ id: i, x, yHigh, yLow, bodyTop, bodyHeight, color, width });
  }
  return candles;
}

export default function HeroChart() {
  const scope = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTouch = useMediaQuery('(pointer: coarse)');
  const prefersReduced = usePrefersReducedMotion();

  const config = useMemo(
    () =>
      isMobile
        ? { count: 26, width: 22, gap: 16, startX: 40 }
        : { count: 50, width: 14, gap: 9, startX: 20 },
    [isMobile]
  );

  const candles = useMemo(() => generateCandles(config), [config]);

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
      stagger: { each: isMobile ? 0.04 : 0.025, from: 'start' }
    }, 0);

    tl.from(bodyEls, {
      scaleY: 0,
      transformOrigin: '50% 100%',
      duration: 0.6,
      stagger: { each: isMobile ? 0.04 : 0.025, from: 'start' }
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

    if (!isMobile) {
      gsap.to(scope.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  }, { scope, dependencies: [candles, isMobile, isTouch, prefersReduced] });

  return (
    <div ref={scope} className="hero-chart" aria-hidden="true">
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%' }}
      >
        {candles.map((c) => (
          <g key={c.id} className="candle">
            <line
              x1={c.x + c.width / 2}
              x2={c.x + c.width / 2}
              y1={c.yHigh}
              y2={c.yLow}
              stroke={c.color}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            <rect
              className="candle-body"
              x={c.x}
              y={c.bodyTop}
              width={c.width}
              height={c.bodyHeight}
              fill={c.color}
              rx={2}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}