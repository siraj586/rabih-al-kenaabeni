import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE } from '../../data/site';
import { linkProps } from '../../lib/links';

ensureGsap();

export default function Ultima() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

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

    gsap.from(section.querySelectorAll('.ultima-actions .btn'), {
      y: 20, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
      scrollTrigger: {
        trigger: section, start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });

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
        <h2 className="section-title">The company I work with</h2>

        <div className="ultima-logo">
          <div className="bars" aria-hidden="true">
            <div className="bar" />
            <div className="bar" />
            <div className="bar" />
          </div>
          <span>Ultima Markets</span>
        </div>

        <div className="bonus-card">
          <span className="bonus-ribbon">Special offer</span>
          <div className="bonus-amount">{SITE.bonus.amount}</div>
          <div className="bonus-body">
            <h3>{SITE.bonus.title}</h3>
            <p>{SITE.bonus.text}</p>
            <a className="btn btn-primary" {...linkProps(SITE.links.ultimaRegister)}>Register and claim the bonus</a>
            <small>{SITE.bonus.terms}</small>
          </div>
        </div>

        <div className="ultima-actions">
          <a className="btn btn-outline" {...linkProps(SITE.links.ultimaGuide)}>How to create and verify my account</a>
          <a className="btn btn-outline" {...linkProps(SITE.links.ultimaWebsite)}>Visit the official website ↗</a>
        </div>

        <p className="warning">{SITE.warningUltima}</p>
      </div>
    </section>
  );
}