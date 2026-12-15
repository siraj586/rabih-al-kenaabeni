import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

ensureGsap();

export default function About() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isDesktopFine = useMediaQuery('(min-width: 768px) and (pointer: fine)');

  useGSAP(() => {
    if (prefersReduced) return;
    const section = scope.current;

    gsap.from(section.querySelector('.about-text'), {
      x: -60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.from(section.querySelector('.about-image-wrap'), {
      x: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });

    if (isDesktopFine) {
      gsap.to(section.querySelector('.about-glow'), {
        scale: 1.15,
        opacity: 0.8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
  }, { scope, dependencies: [prefersReduced, isDesktopFine] });

  return (
    <section id="about" className="section about-section" ref={scope}>
      <div className="container about-grid">
        <div className="about-text">
          <div className="label">About</div>
          <h2>I'm Rabih Al Kenaabeni</h2>
          <p>
            I work in trading with Ultima Markets. My goal is for you to understand
            the market before you put any money into it.
          </p>
          <p>
            I explain the basics in plain language: from reading charts to
            controlling risk, and guide you step by step through opening and
            verifying your account.
          </p>
          <a href="/#contact" className="btn btn-primary">Contact me</a>
        </div>

        <div className="about-image-container">
          <div className="about-glow" aria-hidden="true" />
          <div className="about-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
              alt="Rabih Al Kenaabeni"
              width="800"
              height="1000"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}