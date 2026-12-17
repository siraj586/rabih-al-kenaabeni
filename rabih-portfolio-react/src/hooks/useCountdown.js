import { useEffect, useState } from 'react';

// Time left until `target` (Date or date string). Returns null once it has passed.
// `tick` is how often it refreshes, in ms.
export function useCountdown(target, tick = 1000) {
  const end = target ? new Date(target).getTime() : NaN;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (Number.isNaN(end)) return undefined;
    const id = window.setInterval(() => setNow(Date.now()), tick);
    return () => window.clearInterval(id);
  }, [end, tick]);

  if (Number.isNaN(end)) return null;
  const ms = end - now;
  if (ms <= 0) return null;

  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60
  };
}
