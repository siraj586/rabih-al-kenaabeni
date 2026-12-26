import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

import { SITE } from '../../data/site';
import { linkProps } from '../../lib/links';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

export default function TTMM() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { lang, t } = useLanguage();
  const video = SITE.ttmmVideo[lang];

  useGSAP(() => {
    if (prefersReduced) return;
    const section = scope.current;

    gsap.from(section.querySelector('.ttmm-text'), {
      y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: {
        trigger: section, start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.fromTo(
      section.querySelector('.ttmm-box'),
      { y: 28, opacity: 0, scale: 0.97 },
      {
        y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: section, start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, { scope, dependencies: [prefersReduced] });

  return (
    <section id="ttmm" className="section ttmm-section" ref={scope}>
      <div className="container ttmm-grid">
        <div className="ttmm-text">
          <h2 className="section-title">{t('ttmm.title')}</h2>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            {t('ttmm.subtitle')}
          </p>
          <div className="ttmm-actions">
            <a className="btn btn-primary" {...linkProps(SITE.links.ttmmBuy)}>{t('ttmm.buy')}</a>
          </div>
        </div>
        <div className="ttmm-box">
          <span>TTMM</span>
          <span className="ttmm-price">
            <del>{SITE.ttmm.originalPrice}</del>
            <strong>{SITE.ttmm.price} <small>{t('ttmm.period')}</small></strong>
          </span>
          <span className="ttmm-discount">{t('ttmm.discount')}</span>
        </div>
      </div>
      {video.src && (
        <div className="container">
          {/* key: a new language gets a fresh player, so the old video stops */}
          <video
            key={lang}
            className="ttmm-video"
            src={video.src}
            poster={video.poster || undefined}
            width="1280"
            height="720"
            controls
            playsInline
            preload="none"
            aria-label={t('ttmm.video')}
          />
        </div>
      )}
    </section>
  );
}