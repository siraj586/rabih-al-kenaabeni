import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { SITE, HERO_CHIPS } from '../../data/site';
import { useSectionNav } from '../../hooks/useSectionNav';
import SocialIcon from '../SocialIcon';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

export default function Hero() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const goToSection = useSectionNav();
  const { lang, t } = useLanguage();
  const lines = [t('hero.line1'), t('hero.line2')];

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

    // The placeholder is not on the page while SITE.videosEnabled is false.
    if (videoPlaceholder) {
      gsap.from(videoPlaceholder, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: 'power2.out'
      });
    }

    gsap.from(scope.current.querySelectorAll('.hero-chip'), {
      y: 16,
      opacity: 0,
      duration: 0.5,
      stagger: 0.07,
      delay: 0.7,
      ease: 'power2.out'
    });

  }, {
    scope,
    dependencies: [prefersReduced, isMobile, lang], // replays in the new language
    // Undo the running animation first. Otherwise switching language mid-animation
    // makes GSAP keep the half-visible state as the final one.
    revertOnUpdate: true
  });

  return (
    <section id="hero" className={SITE.videosEnabled ? 'hero' : 'hero hero-no-video'} ref={scope}>
      <div className="container hero-content">
        <h1>
          {lines.map((words, li) => (
            <span key={li}>
              {words.map((word, wi) => (
                <span key={wi}>
                  {/* the last word of each line is gold: "smart", "Rabih" */}
                  <span className={wi === words.length - 1 ? 'word word-gold' : 'word'}>
                    <span className="word-inner">{word}</span>
                  </span>
                  {wi < words.length - 1 ? ' ' : null}
                </span>
              ))}
              {li < lines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        {SITE.videosEnabled && (
          <div className="hero-video-placeholder" role="img" aria-label={t('hero.videoSoon')}>
            <div className="hero-video-grid" aria-hidden="true" />
            <div className="hero-video-play" aria-hidden="true">
              <span />
            </div>
            <div className="hero-video-label">{t('hero.videoLabel')}</div>
          </div>
        )}
        <ul className="hero-chips" aria-label={t('hero.platforms')}>
          {HERO_CHIPS.map((c) => (
            <li key={c.key}>
              <a
                href={`/${c.to}`}
                className={c.highlight ? 'hero-chip hero-chip-gold' : 'hero-chip'}
                onClick={(e) => goToSection(e, c.to)}
              >
                <SocialIcon name={c.key} size={16} />
                <span>{t(`chip.${c.key}`)}</span>
              </a>
            </li>
          ))}
        </ul>
        <p>{t('hero.tagline')}</p>
      </div>
    </section>
  );
}