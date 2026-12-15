import { SITE } from '../data/site';

// True while the Christmas layer should show (enabled and before the end date).
export function isChristmasActive(now = new Date()) {
  const { enabled, until } = SITE.christmas;
  if (!enabled) return false;
  const end = new Date(`${until}T23:59:59`);
  return now <= end;
}
