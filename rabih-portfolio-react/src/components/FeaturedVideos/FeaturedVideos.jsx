import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import VideoPlayer from '../VideoPlayer/VideoPlayer';
import { VIDEOS } from '../../data/videos';

// Each group shows the videos twice so it is always wider than the screen.
// The track holds two identical groups and slides one group's width, then
// restarts, which gives a seamless left-to-right loop.
const REPEAT = 2;

function VideoCard({ video, preload }) {
  return (
    <article className="featured-video-card">
      {video.url ? (
        <VideoPlayer
          src={video.url}
          poster={video.poster}
          title={video.title}
          preload={preload}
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
  const marqueeRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  // Duplicated cards are hidden from keyboard and screen readers.
  useEffect(() => {
    const root = marqueeRef.current;
    if (!root) return;
    root.querySelectorAll('[data-dup="true"]').forEach((el) => el.setAttribute('inert', ''));
  }, [prefersReduced]);

  // Stop the slide while any video is playing (works on touch screens too).
  useEffect(() => {
    const root = marqueeRef.current;
    if (!root) return;
    const onPlay = () => root.classList.add('is-playing');
    const onStop = () => {
      const anyPlaying = [...root.querySelectorAll('video')].some((v) => !v.paused && !v.ended);
      if (!anyPlaying) root.classList.remove('is-playing');
    };
    root.addEventListener('play', onPlay, true);
    root.addEventListener('pause', onStop, true);
    root.addEventListener('ended', onStop, true);
    return () => {
      root.removeEventListener('play', onPlay, true);
      root.removeEventListener('pause', onStop, true);
      root.removeEventListener('ended', onStop, true);
    };
  }, []);

  const groups = prefersReduced ? [0] : [0, 1];

  return (
    <section id="watch" className="section featured-videos-section">
      <div className="container">
        <h2 className="section-title">Watch & Learn</h2>
        <p className="section-subtitle">Three quick lessons to help you trade with more confidence.</p>
      </div>

      <div
        className={`wl-marquee${prefersReduced ? ' wl-static' : ''}`}
        ref={marqueeRef}
        role="region"
        aria-label="Lesson videos"
      >
        <div className="wl-track">
          {groups.map((g) => (
            <div className="wl-group" key={g} data-dup={g === 1 ? 'true' : undefined} aria-hidden={g === 1 ? 'true' : undefined}>
              {Array.from({ length: prefersReduced ? 1 : REPEAT }).flatMap((_, copy) =>
                VIDEOS.map((video) => (
                  <VideoCard
                    key={`${video.id}-${copy}`}
                    video={video}
                    preload={g === 0 && copy === 0 ? 'metadata' : 'none'}
                  />
                ))
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
