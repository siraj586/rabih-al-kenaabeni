import { SITE } from '../data/site';

export function isChristmasActive(now = new Date()) {
  const { enabled, until } = SITE.christmas;
  if (!enabled) return false;
  const end = new Date(`${until}T23:59:59`);
  return now <= end;
}
