import { useMemo } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';

// Three depth layers: far flakes are small, soft and slow; near ones are big, fast
// and drawn as real snowflake shapes (a CSS mask, see .snow-near).
// About a third of the flakes are gold to match the brand.
const LAYERS = [
  { name: 'far', count: 20, size: [2, 4], duration: [18, 26], opacity: [0.25, 0.45], gold: 0.25 },
  { name: 'mid', count: 14, size: [4, 6], duration: [11, 16], opacity: [0.45, 0.7], gold: 0.3 },
  { name: 'near', count: 7, size: [14, 22], duration: [7, 10], opacity: [0.55, 0.85], gold: 0.4 }
];

const rand = ([min, max]) => min + Math.random() * (max - min);

export default function Snow() {
  const isMobile = useMediaQuery('(max-width: 767px)');

  const flakes = useMemo(
    () =>
      LAYERS.flatMap((layer) =>
        Array.from({ length: Math.ceil(layer.count * (isMobile ? 0.5 : 1)) }, (_, i) => {
          const duration = rand(layer.duration);
          return {
            id: `${layer.name}-${i}`,
            layer: layer.name,
            gold: Math.random() < layer.gold,
            left: Math.random() * 100,
            size: rand(layer.size),
            opacity: rand(layer.opacity),
            duration,
            delay: -Math.random() * duration,
            drift: (Math.random() - 0.5) * (layer.name === 'near' ? 140 : 70)
          };
        })
      ),
    [isMobile]
  );

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className={`snowflake snow-${f.layer}${f.gold ? ' gold' : ''}`}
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
  );
}
