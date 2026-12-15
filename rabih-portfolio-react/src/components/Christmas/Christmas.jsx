import { useEffect, useMemo } from 'react';
import { isChristmasActive } from '../../lib/season';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE } from '../../data/site';

const FLAKES = 36;

// Seasonal layer: top banner + falling snow. Renders nothing after SITE.christmas.until.
export default function Christmas() {
  const active = isChristmasActive();
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!active) return undefined;
    document.body.classList.add('xmas');
    return () => document.body.classList.remove('xmas');
  }, [active]);

  const flakes = useMemo(
    () => Array.from({ length: FLAKES }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 4 + Math.random() * 6,
      duration: 9 + Math.random() * 10,
      delay: -Math.random() * 18,
      drift: (Math.random() - 0.5) * 80,
      opacity: 0.35 + Math.random() * 0.5
    })),
    []
  );

  if (!active) return null;

  return (
    <>
      <div className="xmas-banner" role="note">
        <span aria-hidden="true">🎄</span>
        <span>
          Merry Christmas! Register under Rabih&apos;s name and get a <strong>{SITE.bonus.amount} bonus</strong>.
        </span>
        <a href="/#ultima" className="xmas-banner-link">See the offer</a>
        <span aria-hidden="true">🎁</span>
      </div>

      {!prefersReduced && (
        <div className="snow" aria-hidden="true">
          {flakes.map((f) => (
            <span
              key={f.id}
              className="snowflake"
              style={{
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                '--drift': `${f.drift}px`
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
