import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SOCIAL } from '../../data/site';
import { linkProps } from '../../lib/links';
import SocialIcon from '../SocialIcon';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

// Contact = Rabih's social accounts (the email form was removed on purpose).
export default function Contact() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { dir, t } = useLanguage();

  useGSAP(() => {
    if (prefersReduced) return;
    gsap.from(scope.current.querySelectorAll('.social-link'), {
      y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: {
        trigger: scope.current, start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });
  }, { scope, dependencies: [prefersReduced] });

  return (
    <section id="contact" className="section contact-section" ref={scope}>
      <div className="container">
        <h2 className="section-title">{t('contact.title')}</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>
          {t('contact.subtitle')}
        </p>

        <div className="social-list">
          {SOCIAL.map((s) => (
            <a key={s.key} className="social-link" {...linkProps(s.href)}>
              <span className="social-icon-box" aria-hidden="true">
                <SocialIcon name={s.key} />
              </span>
              <span className="social-name">{t(`social.${s.key}`)}</span>
              <span className="arrow" aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
