import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { HERO_CHIPS } from '../../data/site';
import { useLenisRef } from '../../contexts/LenisContext';
import { scrollToHash } from '../../lib/scroll';
import { linkProps } from '../../lib/links';
import SocialIcon from '../SocialIcon';
import CandleTree from '../Christmas/CandleTree';
import { useSeason } from '../../contexts/SeasonContext';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

export default function Hero() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const lenisRef = useLenisRef();
  const { season } = useSeason();
  const { lang, t } = useLanguage();
  const lines = [t('hero.line1'), t('hero.line2')];

  const goTo = (e, hash) => {
    e.preventDefault();
    scrollToHash(hash, lenisRef.current);
  };

  useGSAP(() => {
    if (prefersReduced) return;

    const wordEls = scope.current.querySelectorAll('.word-inner');
    const videoPlaceholder = scope.current.querySelector('.hero-video-placeholder');
    const pEl = scope.current.querySelector('.hero p');

    gsap.from(wordEls, {
      yPercent: 110,
      duration: isMobile ? 0.7 : 0.9,
      stagger: isMobile ? 0.05 : 0.08,
      ease: 'power3.out',
      delay: isMobile ? 0.15 : 0.2
    });

    gsap.from(pEl, {
      y: 24,
      opacity: 0,
      duration: 0.8,
      delay: 0.6,
      ease: 'power2.out'
    });

    gsap.from(videoPlaceholder, {
      y: 24,
      opacity: 0,
      duration: 0.8,
      delay: 0.5,
      ease: 'power2.out'
    });

    gsap.from(scope.current.querySelectorAll('.hero-chip'), {
      y: 16,
      opacity: 0,
      duration: 0.5,
      stagger: 0.07,
      delay: 0.7,
      ease: 'power2.out'
    });

  }, { scope, dependencies: [prefersReduced, isMobile, lang] }); // replays in the new language

  return (
    <section id="hero" className={`hero${season ? ' hero-has-tree' : ''}`} ref={scope}>
      <div className="container hero-content">
        <h1>
          {lines.map((words, li) => (
            <span key={li}>
              {words.map((word, wi) => (
                <span key={wi}>
                  <span className="word">
                    <span className="word-inner">{word}</span>
                  </span>
                  {wi < words.length - 1 ? ' ' : null}
                </span>
              ))}
              {li < lines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <div className="hero-video-placeholder" role="img" aria-label={t('hero.videoSoon')}>
          <div className="hero-video-grid" aria-hidden="true" />
          <div className="hero-video-play" aria-hidden="true">
            <span />
          </div>
          <div className="hero-video-label">{t('hero.videoLabel')}</div>
        </div>
        <ul className="hero-chips" aria-label={t('hero.platforms')}>
          {HERO_CHIPS.map((c) => (
            <li key={c.key}>
              {c.to ? (
                <a href={`/${c.to}`} className="hero-chip" onClick={(e) => goTo(e, c.to)}>
                  <SocialIcon name={c.key} size={16} />
                  <span>{t(`chip.${c.key}`)}</span>
                </a>
              ) : (
                <a className="hero-chip" {...linkProps(c.href)}>
                  <SocialIcon name={c.key} size={16} />
                  <span>{t(`chip.${c.key}`)}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
        <p>{t('hero.tagline')}</p>
      </div>
      {season && <CandleTree season={season} />}
    </section>
  );
}