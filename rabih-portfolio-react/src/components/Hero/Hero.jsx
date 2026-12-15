import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import HeroChart from '../HeroChart/HeroChart';
import { SITE, HERO_CHIPS } from '../../data/site';
import { useLenisRef } from '../../contexts/LenisContext';
import { scrollToHash } from '../../lib/scroll';
import { linkProps } from '../../lib/links';
import SocialIcon from '../SocialIcon';

ensureGsap();

const WORDS = [
  { text: 'Trade', br: false },
  { text: 'smart', br: true },
  { text: 'Trade', br: false },
  { text: 'with', br: false },
  { text: 'Rabih', br: false }
];

export default function Hero() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const lenisRef = useLenisRef();

  const goTo = (e, hash) => {
    e.preventDefault();
    scrollToHash(hash, lenisRef.current);
  };

  useGSAP(() => {
    if (prefersReduced) return;

    const wordEls = scope.current.querySelectorAll('.word-inner');
    const videoPlaceholder = scope.current.querySelector('.hero-video-placeholder');
    const pEl = scope.current.querySelector('.hero p');
    const btnEls = scope.current.querySelectorAll('.hero-buttons .btn');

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

    gsap.from(btnEls, {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      delay: 0.8,
      ease: 'power2.out'
    });
  }, { scope, dependencies: [prefersReduced, isMobile] });

  return (
    <section id="hero" className="hero" ref={scope}>
      <HeroChart />
      <div className="container hero-content">
        <h1>
          {WORDS.map((w, i) => (
            <span key={i}>
              <span className="word">
                <span className="word-inner">{w.text}</span>
              </span>
              {w.br ? <br /> : ' '}
            </span>
          ))}
        </h1>
        <div className="hero-video-placeholder" role="img" aria-label="Video coming soon">
          <div className="hero-video-grid" aria-hidden="true" />
          <div className="hero-video-play" aria-hidden="true">
            <span />
          </div>
          <div className="hero-video-label">Your video will appear here</div>
        </div>
        <ul className="hero-chips" aria-label="Rabih's platforms">
          {HERO_CHIPS.map((c) => (
            <li key={c.key}>
              {c.to ? (
                <a href={`/${c.to}`} className="hero-chip" onClick={(e) => goTo(e, c.to)}>
                  <SocialIcon name={c.key} size={16} />
                  <span>{c.label}</span>
                </a>
              ) : (
                <a className="hero-chip" {...linkProps(c.href)}>
                  <SocialIcon name={c.key} size={16} />
                  <span>{c.label}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
        <p>{SITE.tagline}</p>
        <div className="hero-buttons">
          <a href="/#contact" className="btn btn-primary">Start here</a>
        </div>
      </div>
    </section>
  );
}