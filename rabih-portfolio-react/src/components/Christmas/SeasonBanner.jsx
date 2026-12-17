import { useLocation, useNavigate } from 'react-router-dom';
import { SITE } from '../../data/site';
import { useCountdown } from '../../hooks/useCountdown';
import { useLenisRef } from '../../contexts/LenisContext';
import { scrollToHash } from '../../lib/scroll';
import { newYearNumber } from '../../lib/season';
import { useLanguage } from '../../contexts/LanguageContext';

const pad = (n) => String(n).padStart(2, '0');

// The date set in site.js if it is still ahead, otherwise the last second of this year.
function offerEnd(now) {
  const custom = SITE.season.offerEndsAt ? new Date(SITE.season.offerEndsAt) : null;
  if (custom && !Number.isNaN(custom.getTime()) && custom > now) return custom;
  return new Date(now.getFullYear(), 11, 31, 23, 59, 59);
}

function Countdown({ left, label, showDays = true }) {
  const { t } = useLanguage();
  return (
    <span className="season-countdown" role="timer" aria-label={label}>
      <span className="season-countdown-label">{label}</span>
      {showDays && left.days > 0 && <b>{left.days}{t('season.d')}</b>}
      <b>{pad(left.hours)}{t('season.h')}</b>
      <b>{pad(left.minutes)}{t('season.m')}</b>
      <b>{pad(left.seconds)}{t('season.s')}</b>
    </span>
  );
}

export default function SeasonBanner({ season }) {
  const location = useLocation();
  const navigate = useNavigate();
  const lenisRef = useLenisRef();
  const { t } = useLanguage();

  const now = new Date();
  const year = newYearNumber(now);
  const isNewYearsEve = season === 'newyear' && now.getMonth() === 11 && now.getDate() === 31;

  // On Dec 31 count down to midnight; otherwise count down to the end of the offer.
  const toMidnight = useCountdown(isNewYearsEve ? new Date(year, 0, 1) : null);
  const toOfferEnd = useCountdown(offerEnd(now));

  const goToOffer = (e) => {
    e.preventDefault();
    if (location.pathname === '/') scrollToHash('#ultima', lenisRef.current);
    else navigate('/#ultima');
  };

  const greeting = season === 'christmas' ? t('season.merry') : t('season.happyNewYear', { year });

  return (
    <div className="xmas-banner" role="note">
      <span className="xmas-banner-text">
        <span aria-hidden="true">{season === 'christmas' ? '🎄' : '🥂'}</span>{' '}
        {toMidnight ? t('season.almostHere', { year }) : greeting}{' '}
        <span className="xmas-banner-long">{t('season.registerLong')}</span>
        <span className="xmas-banner-short">{t('season.registerShort')}</span>{' '}
        <strong>{t('season.bonus', { amount: SITE.bonus.amount })}</strong>.
      </span>

      {toMidnight ? (
        <Countdown left={toMidnight} label={t('season.yearStarts', { year })} showDays={false} />
      ) : (
        toOfferEnd && <Countdown left={toOfferEnd} label={t('season.offerEnds')} />
      )}

      <a href="/#ultima" className="xmas-banner-link" onClick={goToOffer}>
        {t('season.seeOffer')}
      </a>
    </div>
  );
}
