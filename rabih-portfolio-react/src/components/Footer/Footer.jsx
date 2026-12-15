import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE } from '../../data/site';

ensureGsap();

export default function Footer() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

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

  const { dev, contact, work } = SITE.footer;

  return (
    <>
      <div
        className="container"
        style={{ paddingBottom: 24, color: 'var(--text-muted)', fontSize: 12 }}
      >
        {SITE.riskWarning}
      </div>

      <footer className="footer" ref={scope}>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>{dev.title}</h4>
              <p>{dev.text}</p>
            </div>
            <div className="footer-col">
              <h4>{contact.title}</h4>
              <p>{contact.phone}</p>
              <p>{contact.email}</p>
            </div>
            <div className="footer-col">
              <h4>{work.title}</h4>
              <p>{work.handle}</p>
              <p>{work.site}</p>
            </div>
          </div>
          <div className="footer-bottom">
            © 2026 {SITE.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}