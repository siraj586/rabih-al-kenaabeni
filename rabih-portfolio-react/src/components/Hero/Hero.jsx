import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { SITE, HERO_CHIPS } from '../../data/site';
import { useLenisRef } from '../../contexts/LenisContext';
import { scrollToHash } from '../../lib/scroll';
import { linkProps } from '../../lib/links';
import { isChristmasActive } from '../../lib/season';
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
  const christmasActive = isChristmasActive();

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

  }, { scope, dependencies: [prefersReduced, isMobile] });

  return (
    <section id="hero" className="hero" ref={scope}>
      {christmasActive && (
        <svg
          className="hero-christmas-tree"
          viewBox="0 0 140 190"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M70 5 78 22 96 24 83 36 87 54 70 45 53 54 57 36 44 24 62 22Z" fill="#ffe08a" />
          <path d="m70 28 24 38H46Z" fill="#176b43" />
          <path d="m70 51 34 47H36Z" fill="#16804c" />
          <path d="m70 76 45 55H25Z" fill="#11663d" />
          <path d="M63 128h14v30H63z" fill="#8b5a35" />
          <path d="M47 64q23 15 46 0M38 96q32 20 64 0M30 127q40 23 80 0" fill="none" stroke="#d4af37" strokeWidth="2" />
          <circle cx="61" cy="67" r="4" fill="#ef5350" />
          <circle cx="83" cy="78" r="4" fill="#8bc34a" />
          <circle cx="48" cy="97" r="4" fill="#ffe08a" />
          <circle cx="87" cy="105" r="4" fill="#ef5350" />
          <circle cx="67" cy="119" r="4" fill="#8bc34a" />
          <circle cx="99" cy="124" r="4" fill="#ffe08a" />
          <ellipse cx="70" cy="164" rx="39" ry="7" fill="rgba(212,175,55,.16)" />
        </svg>
      )}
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
      </div>
    </section>
  );
}