import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE } from '../../data/site';
import { linkProps } from '../../lib/links';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

export default function Footer() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { t } = useLanguage();

  useGSAP(() => {
    if (prefersReduced) return;
    const footer = scope.current;

    gsap.from(footer, {
      y: 30, opacity: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: {
        trigger: footer, start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.from(footer.querySelectorAll('.footer-col'), {
      y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: {
        trigger: footer, start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });
  }, { scope, dependencies: [prefersReduced] });

  return (
    <>
      <div
        className="container"
        style={{ paddingBottom: 24, color: 'var(--text-muted)', fontSize: 12 }}
      >
        {t('common.riskWarning')}
      </div>

      <footer className="footer" ref={scope}>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>{t('footer.devTitle')}</h4>
              <p>
                {t('footer.devText')}{' '}
                <a className="footer-link" {...linkProps(SITE.footer.devInstagram)}>{t('footer.devCta')}</a>
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            {t('footer.rights', { year: new Date().getFullYear(), name: SITE.name })}
          </div>
        </div>
      </footer>
    </>
  );
}