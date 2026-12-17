import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { VIDEOS } from '../data/videos';
import { ULTIMA_URL } from '../data/site';
import { isSafeExternalUrl, safeRedirect } from '../lib/security';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import VideoPlayer from '../components/VideoPlayer/VideoPlayer';
import VideoNavigation from '../components/VideoNavigation/VideoNavigation';
import { useLanguage } from '../contexts/LanguageContext';

export default function Videos() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completed, setCompleted] = useState(false);
  const { dir, t } = useLanguage();

  const current = VIDEOS[currentIdx];
  const isLast = currentIdx === VIDEOS.length - 1;
  const title = t(`video.${current.id}.title`);

  useEffect(() => {
    setCompleted(false);
  }, [currentIdx]);

  useEffect(() => {
    document.title = t('videos.pageTitle', { title });
    return () => {
      document.title = t('meta.title');
    };
  }, [title, t]);

  const handleComplete = () => setCompleted(true);

  const handleNext = () => {
    if (!completed) return;

    if (isLast) {
      if (!isSafeExternalUrl(ULTIMA_URL)) {
        alert(t('videos.badUrl'));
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
            {dir === 'rtl' ? '→' : '←'} {t('videos.back')}
          </Link>
          <h1 className="section-title" style={{ marginTop: 16 }}>
            {title}
          </h1>
          <p className="section-subtitle">{t(`video.${current.id}.desc`)}</p>
        </div>

        <ProgressBar current={currentIdx + 1} total={VIDEOS.length} />

        <VideoPlayer
          key={current.id}
          src={current.url}
          poster={current.poster}
          title={title}
          onComplete={handleComplete}
        />

        <VideoNavigation
          onPrev={handlePrev}
          onNext={handleNext}
          canGoPrev={currentIdx > 0}
          canGoNext={completed}
          nextLabel={isLast ? t('videos.visitUltima') : t('videos.next')}
        />
      </div>
    </div>
  );
}