import { useEffect, useRef, useState } from 'react';
import VideoPlayer from '../VideoPlayer/VideoPlayer';
import { VIDEOS } from '../../data/videos';

function VideoCard({ video }) {
  return (
    <article className="featured-video-card">
      {video.url ? (
        <VideoPlayer
          src={video.url}
          poster={video.poster}
          title={video.title}
          preload="metadata"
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
  );
}

export default function FeaturedVideos() {
  const carouselRef = useRef(null);
  const viewportRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = carouselRef.current;
    if (!root) return;
    root.querySelectorAll('video').forEach((video) => video.pause());
  }, [activeIndex]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let frame = 0;
    const updateActiveSlide = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportLeft = viewport.getBoundingClientRect().left;
        const slides = [...viewport.querySelectorAll('.wl-slide')];
        let closestIndex = 0;
        let closestDistance = Infinity;

        slides.forEach((slide, index) => {
          const distance = Math.abs(slide.getBoundingClientRect().left - viewportLeft);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        setActiveIndex(closestIndex);
      });
    };

    viewport.addEventListener('scroll', updateActiveSlide, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener('scroll', updateActiveSlide);
    };
  }, []);

  const goToSlide = (index) => {
    const slide = viewportRef.current?.querySelectorAll('.wl-slide')[index];
    slide?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    setActiveIndex(index);
  };

  return (
    <section id="watch" className="section featured-videos-section">
      <div className="container">
        <h2 className="section-title">Watch & Learn</h2>
        <p className="section-subtitle">Three quick lessons to help you trade with more confidence.</p>
      </div>

      <div
        className="wl-carousel"
        ref={carouselRef}
        role="region"
        aria-label="Lesson videos"
      >
        <div className="wl-viewport" ref={viewportRef}>
          <div className="wl-track">
            {VIDEOS.map((video, index) => (
              <div
                className="wl-slide"
                key={video.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${VIDEOS.length}`}
              >
                <VideoCard video={video} />
              </div>
            ))}
          </div>
        </div>
        <div className="wl-controls">
          <button
            className="wl-arrow"
            type="button"
            aria-label="Previous lesson"
            disabled={activeIndex === 0}
            onClick={() => goToSlide(Math.max(0, activeIndex - 1))}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <div className="wl-dots" role="group" aria-label="Choose a lesson">
            {VIDEOS.map((video, index) => (
              <button
                className={`wl-dot${index === activeIndex ? ' is-active' : ''}`}
                key={video.id}
                type="button"
                aria-label={`Show lesson ${index + 1}: ${video.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
          <button
            className="wl-arrow"
            type="button"
            aria-label="Next lesson"
            disabled={activeIndex === VIDEOS.length - 1}
            onClick={() => goToSlide(Math.min(VIDEOS.length - 1, activeIndex + 1))}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
