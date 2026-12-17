import { useSeason } from '../../contexts/SeasonContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import Fireworks from './Fireworks';

// Effects that sit BEHIND the page content (same layer as the chart background).
export default function SeasonBackdrop() {
  const { season, effectsOn } = useSeason();
  const prefersReduced = usePrefersReducedMotion();
  if (season !== 'newyear' || !effectsOn || prefersReduced) return null;
  return <Fireworks />;
}
