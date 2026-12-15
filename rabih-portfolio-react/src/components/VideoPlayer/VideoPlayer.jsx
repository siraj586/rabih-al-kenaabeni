import { useEffect, useRef, useState } from 'react';

export default function VideoPlayer({ src, poster, title, onComplete, preload = 'metadata' }) {
  const videoRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!src) {
      setStatus('missing');
      return;
    }
    setStatus('loading');
  }, [src]);

  const handleLoadedData = () => setStatus('ready');
  const handlePlay = () => setStatus('playing');
  const handlePause = () => {
    if (status !== 'ended') setStatus('ready');
  };
  const handleEnded = () => {
    setStatus('ended');
    onComplete?.();
  };
  const handleError = () => setStatus('error');

  return (
    <div className="video-player">
      {status === 'missing' && (
        <div className="video-overlay">
          This video is not configured yet. Set the corresponding VITE_VIDEO_*_URL
          environment variable.
        </div>
      )}
      {status === 'error' && (
        <div className="video-overlay error" role="alert">
          Failed to load video. Please check your connection and try again.
        </div>
      )}
      {status === 'loading' && (
        <div className="video-overlay" aria-live="polite">Loading video…</div>
      )}

      {src && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          playsInline
          preload={preload}
          aria-label={title || 'Video'}
          onLoadedData={handleLoadedData}
          onPlay={handlePlay}
          onPause={handlePause}
          onEnded={handleEnded}
          onError={handleError}
        />
      )}
    </div>
  );
}