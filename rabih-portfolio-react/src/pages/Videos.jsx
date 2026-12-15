import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { VIDEOS } from '../data/videos';
import { ULTIMA_URL } from '../data/site';
import { isSafeExternalUrl, safeRedirect } from '../lib/security';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import VideoPlayer from '../components/VideoPlayer/VideoPlayer';
import VideoNavigation from '../components/VideoNavigation/VideoNavigation';

export default function Videos() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = VIDEOS[currentIdx];
  const isLast = currentIdx === VIDEOS.length - 1;

  useEffect(() => {
    setCompleted(false);
  }, [currentIdx]);

  useEffect(() => {
    document.title = `${current.title} — Videos — Rabih Al Kenaabeni`;
    return () => {
      document.title = 'Rabih Al Kenaabeni — Trading Education';
    };
  }, [current.title]);

  const handleComplete = () => setCompleted(true);

  const handleNext = () => {
    if (!completed) return;

    if (isLast) {
      if (!isSafeExternalUrl(ULTIMA_URL)) {
        alert('The external destination URL is not configured correctly.');
        return;
      }
      safeRedirect(ULTIMA_URL);
      return;
    }

    setCurrentIdx((i) => i + 1);
  };

  const handlePrev = () => {
    if (currentIdx === 0) return;
    setCurrentIdx((i) => i - 1);
  };

  return (
    <div className="videos-page">
      <div className="container">
        <div className="videos-header">
          <Link to="/" style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            ← Back to home
          </Link>
          <h1 className="section-title" style={{ marginTop: 16 }}>
            {current.title}
          </h1>
          <p className="section-subtitle">{current.description}</p>
        </div>

        <ProgressBar current={currentIdx + 1} total={VIDEOS.length} />

        <VideoPlayer
          key={current.id}
          src={current.url}
          poster={current.poster}
          title={current.title}
          onComplete={handleComplete}
        />

        <VideoNavigation
          onPrev={handlePrev}
          onNext={handleNext}
          canGoPrev={currentIdx > 0}
          canGoNext={completed}
          nextLabel={isLast ? 'Visit Ultima Markets' : 'Next Video'}
        />
      </div>
    </div>
  );
}