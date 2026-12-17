import { useSeason } from '../../contexts/SeasonContext';
import { useLanguage } from '../../contexts/LanguageContext';

// Floating button to switch snow / fireworks / twinkling off and on. The choice is remembered.
export default function EffectsToggle() {
  const { season, effectsOn, toggleEffects } = useSeason();
  const { t } = useLanguage();
  const fireworks = season === 'newyear';
  const label = effectsOn
    ? t(fireworks ? 'season.fxOff' : 'season.snowOff')
    : t(fireworks ? 'season.fxOn' : 'season.snowOn');

  return (
    <button
      type="button"
      className={`effects-toggle${effectsOn ? '' : ' off'}`}
      onClick={toggleEffects}
      aria-pressed={effectsOn}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" aria-hidden="true" focusable="false">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
        <path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" />
        {!effectsOn && <path className="effects-toggle-slash" d="M4 4l16 16" />}
      </svg>
    </button>
  );
}
