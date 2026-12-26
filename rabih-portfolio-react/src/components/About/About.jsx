import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE } from '../../data/site';
import { useLanguage } from '../../contexts/LanguageContext';
import photo from '../../assets/rabih.webp';

ensureGsap();

export default function About() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { t } = useLanguage();

  useGSAP(() => {
    if (prefersReduced) return;
    gsap.from(scope.current.querySelector('.about-panel'), {
      y: 32, opacity: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: scope.current, start: 'top 80%', once: true }
    });
  }, { scope, dependencies: [prefersReduced] });

  return (
    <section id="about" className="section about-section" ref={scope}>
      <div className="container">
        <div className="about-panel">
          <div className="about-text">
            <h2 className="about-name">{SITE.name}</h2>
            <p className="about-role">{t('about.role')}</p>
            <p className="about-nationality">{t('about.nationality')}</p>
            <p className="about-bio">{t('about.text1')}</p>
            <p className="about-bio">{t('about.text2')}</p>
            <p className="about-bio">{t('about.text3')}</p>
          </div>
          {/* width/height reserve the space, so the page does not jump when the photo loads */}
          <img className="about-photo" src={photo} alt={SITE.name} width="848" height="1060" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  );
}
