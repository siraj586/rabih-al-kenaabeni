import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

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
    <section className="section ttmm-section" ref={scope}>
      <div className="container ttmm-grid">
        <div className="ttmm-text">
          <h2 className="section-title">TTMM indicator and community</h2>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            Our own indicator, with TTMM communities for discussion and learning.
            Indicator access is paid. It is a support tool and does not guarantee any profit.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href="#" className="btn btn-primary" onClick={(e) => e.preventDefault()}>Get the indicator</a>
            <a href="#" className="btn btn-outline" onClick={(e) => e.preventDefault()}>Join the community</a>
          </div>
        </div>
        <div className="ttmm-box">TTMM</div>
      </div>
    </section>
  );
}