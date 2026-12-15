import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

import { SITE } from '../../data/site';
import { linkProps } from '../../lib/links';
import SocialIcon from '../SocialIcon';

ensureGsap();

export default function TTMM() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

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
          <h2 className="section-title">TTMM indicator and community</h2>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            Our own indicator, with TTMM communities for discussion and learning.
            Indicator access is paid. It is a support tool and does not guarantee any profit.
          </p>
          <div className="ttmm-actions">
            <a className="btn btn-primary" {...linkProps(SITE.links.ttmmBuy)}>Get the indicator</a>
          </div>
          <p className="ttmm-community-label">Join the TTMM community</p>
          <div className="ttmm-actions">
            <a className="btn btn-outline btn-icon" {...linkProps(SITE.links.telegram)}>
              <SocialIcon name="telegram" /> Telegram
            </a>
            <a className="btn btn-outline btn-icon" {...linkProps(SITE.links.whatsapp)}>
              <SocialIcon name="whatsapp" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="ttmm-box">
          <span>TTMM</span>
          <span className="ttmm-price">
            {SITE.ttmm.price} <small>{SITE.ttmm.period}</small>
          </span>
        </div>
      </div>
    </section>
  );
}