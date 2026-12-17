import { useMediaQuery } from '../../hooks/useMediaQuery';

// A string of gold & white bulbs hanging across the top of the page.
export default function FairyLights({ twinkle }) {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const count = isMobile ? 9 : 18;

  // Wire: one sagging curve per bulb. viewBox is stretched to the full width.
  let d = 'M0 4';
  for (let i = 0; i < count; i++) {
    d += ` Q${i * 100 + 50} 32 ${(i + 1) * 100} 4`;
  }

  return (
    <div className={`fairy-lights${twinkle ? '' : ' still'}`} aria-hidden="true">
      <svg viewBox={`0 0 ${count * 100} 40`} preserveAspectRatio="none">
        <path d={d} />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`bulb bulb-${i % 3}`}
          style={{ left: `${((i + 0.5) / count) * 100}%`, '--delay': `${(i % 4) * 0.45}s` }}
        />
      ))}
    </div>
  );
}
