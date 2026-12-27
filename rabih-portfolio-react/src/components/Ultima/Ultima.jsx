import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE } from '../../data/site';
import { linkProps } from '../../lib/links';
import GiftBox from '../Christmas/GiftBox';
import ultimaIcon from '../../assets/ultima-markets.webp';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

export default function Ultima() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { t } = useLanguage();

  useGSAP(() => {
    if (prefersReduced) return;
    const section = scope.current;

    gsap.fromTo(
      section.querySelector('.ultima-logo'),
      { y: 28, opacity: 0, scale: 0.97 },
      {
        y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: section, start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.from(section.querySelector('.bonus-card'), {
      y: 30, opacity: 0, scale: 0.97, duration: 0.8, ease: 'power3.out',
      scrollTrigger: {
        trigger: section.querySelector('.bonus-card'), start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.from(section.querySelector('.warning'), {
      opacity: 0, duration: 0.8, delay: 0.2,
      scrollTrigger: {
        trigger: section, start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });
  }, { scope, dependencies: [prefersReduced] });

  return (
    <section id="ultima" className="section ultima-section" ref={scope}>
      <div className="container ultima">
        <h2 className="section-title">{t('ultima.title')}</h2>

        <div className="ultima-logo">
          {/* Ultima Markets app icon, from the TTMM landing page. alt is empty: the name is written next to it. */}
          <img className="ultima-icon" src={ultimaIcon} alt="" width="56" height="56" loading="lazy" decoding="async" />
          <span>Ultima Markets</span>
        </div>

        <GiftBox>
          <div className="bonus-card">
            <span className="bonus-ribbon">{t('bonus.ribbon')}</span>
            <div className="bonus-amount">{SITE.bonus.amount}</div>
            <div className="bonus-body">
              <h3>{t('bonus.title')}</h3>
              <p>{t('bonus.text', { amount: SITE.bonus.amount })}</p>
              <div className="bonus-actions">
                <a className="btn btn-primary" {...linkProps(SITE.links.ultimaRegister)}>{t('bonus.cta')}</a>
                <a className="btn btn-outline" {...linkProps(SITE.links.ultimaApp)}>{t('bonus.appCta')}</a>
              </div>
              <small>{t('bonus.terms')}</small>
            </div>
          </div>
        </GiftBox>

        <p className="warning">{t('ultima.warning')}</p>
      </div>
    </section>
  );
}