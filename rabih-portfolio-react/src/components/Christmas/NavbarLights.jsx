import { useSeason } from '../../contexts/SeasonContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import FairyLights from './FairyLights';

// Lives inside the sticky navbar, so the lights stay on screen in every section.
export default function NavbarLights() {
  const { season, effectsOn } = useSeason();
  const prefersReduced = usePrefersReducedMotion();
  if (!season) return null;
  return <FairyLights twinkle={effectsOn && !prefersReduced} />;
}
