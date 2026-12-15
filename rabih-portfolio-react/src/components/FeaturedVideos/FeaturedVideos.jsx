import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import VideoPlayer from '../VideoPlayer/VideoPlayer';
import { VIDEOS } from '../../data/videos';

ensureGsap();

export default function FeaturedVideos() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  useGSAP(() => {
    const cards = scope.current.querySelectorAll('.featured-video-card');

    if (prefersReduced) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    gsap.from(cards, {
      y: 48,
      opacity: 0,
      duration: 0.85,
      stagger: 0.16,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: scope.current,
        start: 'top 78%',
        toggleActions: 'play none none reverse'
      }
    });
  }, { scope, dependencies: [prefersReduced] });

  return (
    <section className="section featured-videos-section" ref={scope}>
      <div className="container">
        <h2 className="section-title">Watch & Learn</h2>
        <p className="section-subtitle">Three quick lessons to help you trade with more confidence.</p>

        <div className="featured-video-grid">
          {VIDEOS.map((video) => (
            <article className="featured-video-card" key={video.id}>
              {video.url ? (
                <VideoPlayer
                  src={video.url}
                  poster={video.poster}
                  title={video.title}
                />
              ) : (
                <div className="hero-video-placeholder featured-video-placeholder" role="img" aria-label="Video coming soon">
                  <div className="hero-video-grid" aria-hidden="true" />
                  <div className="hero-video-play" aria-hidden="true">
                    <span />
                  </div>
                  <div className="hero-video-label">Your video will appear here</div>
                </div>
              )}
              <div className="featured-video-info">
                <span className="featured-video-number">0{video.id}</span>
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
