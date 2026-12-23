import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE, SOCIAL } from '../../data/site';
import { linkProps } from '../../lib/links';
import SocialIcon from '../SocialIcon';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

// One panel: the free Telegram community is the main action, the other accounts are a list.
export default function Contact() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { dir, t } = useLanguage();

  useGSAP(() => {
    if (prefersReduced) return;
    gsap.from(scope.current.querySelector('.community-panel'), {
      y: 32, opacity: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: {
        trigger: scope.current, start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });
  }, { scope, dependencies: [prefersReduced] });

  return (
    <section id="contact" className="section contact-section" ref={scope}>
      <div className="container">
        <div className="community-panel">
          <div className="community-main">
            <h2 className="section-title">{t('contact.title')}</h2>
            <p className="section-subtitle">{t('contact.subtitle')}</p>
            <a className="btn btn-primary community-btn" {...linkProps(SITE.links.telegram)}>
              <SocialIcon name="telegram" size={20} /> {t('contact.telegramCta')}
            </a>
          </div>
          <ul className="community-list" aria-label={t('contact.others')}>
            {SOCIAL.map((s) => (
              <li key={s.key}>
                <a className="community-row" {...linkProps(s.href)}>
                  <SocialIcon name={s.key} size={22} />
                  <span className="community-name">{t(`social.${s.key}`)}</span>
                  <span className="arrow" aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
