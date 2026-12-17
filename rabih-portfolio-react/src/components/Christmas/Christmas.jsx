import { useSeason } from '../../contexts/SeasonContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import SeasonBanner from './SeasonBanner';
import FairyLights from './FairyLights';
import Snow from './Snow';
import EffectsToggle from './EffectsToggle';

// Seasonal layer that sits above the navbar: banner, fairy lights, snow, on/off switch.
// Fireworks live in <SeasonBackdrop /> (behind the content), the tree in the hero,
// and the gift box in the Ultima section.
export default function Christmas() {
  const { season, effectsOn } = useSeason();
  const prefersReduced = usePrefersReducedMotion();

  if (!season) return null;

  const animate = effectsOn && !prefersReduced;

  return (
    <>
      <SeasonBanner season={season} />
      <FairyLights twinkle={animate} />
      {animate && <Snow />}
      {!prefersReduced && <EffectsToggle />}
    </>
  );
}
