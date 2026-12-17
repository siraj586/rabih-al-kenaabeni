import { SITE } from '../data/site';

const SEASONS = ['christmas', 'newyear'];

// 'MM-DD' -> number like 1231, so dates can be compared inside one year.
const md = (str) => Number(str.replace('-', ''));

function inRange(today, { from, to }) {
  const a = md(from);
  const b = md(to);
  // A range like 12-31 -> 01-06 wraps around the new year.
  return a <= b ? today >= a && today <= b : today >= a || today <= b;
}

// Returns 'christmas', 'newyear' or null.
export function getSeason(now = new Date()) {
  if (typeof window !== 'undefined') {
    const forced = new URLSearchParams(window.location.search).get('season');
    if (forced === 'off') return null;
    if (SEASONS.includes(forced)) return forced;
  }

  const { enabled, christmas, newYear } = SITE.season;
  if (!enabled) return null;

  const today = (now.getMonth() + 1) * 100 + now.getDate();
  if (inRange(today, christmas)) return 'christmas';
  if (inRange(today, newYear)) return 'newyear';
  return null;
}

// The year being celebrated: in December it is next year, in January it is this year.
export function newYearNumber(now = new Date()) {
  return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
}
