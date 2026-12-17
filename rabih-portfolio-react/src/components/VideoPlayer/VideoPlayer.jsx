import { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function VideoPlayer({ src, poster, title, onComplete, preload = 'metadata' }) {
  const [status, setStatus] = useState('loading');
  const { t } = useLanguage();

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
          {t('video.missing')}
        </div>
      )}
      {status === 'error' && (
        <div className="video-overlay error" role="alert">
          {t('video.error')}
        </div>
      )}
      {status === 'loading' && (
        <div className="video-overlay" aria-live="polite">{t('video.loading')}</div>
      )}

      {src && (
        <video
          src={src}
          poster={poster}
          controls
          playsInline
          preload={preload}
          aria-label={title || t('video.fallbackLabel')}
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