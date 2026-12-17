import { useEffect, useRef, useState } from 'react';
import { useSeason } from '../../contexts/SeasonContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useLanguage } from '../../contexts/LanguageContext';

const STORAGE_KEY = 'season-gift-opened';
const OPEN_MS = 900;

function alreadyOpened() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

// During the season, hides its children (the bonus card) inside a wrapped present.
// One click unwraps it. Stays open for the rest of the visit.
export default function GiftBox({ children }) {
  const { season } = useSeason();
  const prefersReduced = usePrefersReducedMotion();
  const { t } = useLanguage();
  const [state, setState] = useState(() => (season && !alreadyOpened() ? 'wrapped' : 'open'));
  const contentRef = useRef(null);
  const timer = useRef(0);

  // While wrapped, the card behind must not be clickable or reachable with Tab.
  useEffect(() => {
    if (contentRef.current) contentRef.current.inert = state === 'wrapped';
  }, [state]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!season) return children;

  const finish = () => {
    setState('open');
    // The gift button disappears, so hand focus to the card's main button.
    contentRef.current?.querySelector('a, button')?.focus({ preventScroll: true });
  };

  const unwrap = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
    if (prefersReduced) {
      finish();
      return;
    }
    setState('opening');
    timer.current = window.setTimeout(finish, OPEN_MS);
  };

  return (
    <div className={`gift-wrap gift-${state}`}>
      <div className="gift-content" ref={contentRef} aria-hidden={state === 'wrapped' || undefined}>
        {children}
      </div>

      {state !== 'open' && (
        <button
          type="button"
          className="gift-box"
          onClick={unwrap}
          disabled={state === 'opening'}
          aria-label={t('gift.aria')}
        >
          <span className="gift-art" aria-hidden="true">
            <span className="gift-lid">
              <span className="gift-bow" />
            </span>
            <span className="gift-body" />
          </span>
          <span className="gift-text">
            <strong>{t('gift.title')}</strong>
            <small>{t('gift.hint')}</small>
          </span>
        </button>
      )}
    </div>
  );
}
