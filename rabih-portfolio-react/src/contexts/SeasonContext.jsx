import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSeason } from '../lib/season';

const STORAGE_KEY = 'season-effects-off';

const SeasonContext = createContext({ season: null, effectsOn: false, toggleEffects: () => {} });

function readEffectsOff() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false; // storage blocked (private mode etc.)
  }
}

export function SeasonProvider({ children }) {
  const [season] = useState(() => getSeason());
  const [effectsOff, setEffectsOff] = useState(readEffectsOff);

  const toggleEffects = useCallback(() => {
    setEffectsOff((off) => {
      const next = !off;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // Body classes let plain CSS react to the season (gold banner, snow caps...).
  useEffect(() => {
    if (!season) return undefined;
    const classes = ['xmas', `season-${season}`];
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, [season]);

  const value = useMemo(
    () => ({ season, effectsOn: Boolean(season) && !effectsOff, toggleEffects }),
    [season, effectsOff, toggleEffects]
  );

  return <SeasonContext.Provider value={value}>{children}</SeasonContext.Provider>;
}

export function useSeason() {
  return useContext(SeasonContext);
}
