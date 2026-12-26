import { useSeason } from '../../contexts/SeasonContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import SeasonBanner from './SeasonBanner';
import Snow from './Snow';
import EffectsToggle from './EffectsToggle';

// Seasonal layer that sits above the navbar: banner, snow, on/off switch.
// The fairy lights live inside the sticky navbar (<NavbarLights />).
// Fireworks live in <SeasonBackdrop /> (behind the content) and the gift box in the Ultima section.
export default function Christmas() {
  const { season, effectsOn } = useSeason();
  const prefersReduced = usePrefersReducedMotion();

  if (!season) return null;

  const animate = effectsOn && !prefersReduced;

  return (
    <>
      <SeasonBanner season={season} />
      {animate && <Snow />}
      {!prefersReduced && <EffectsToggle />}
    </>
  );
}
