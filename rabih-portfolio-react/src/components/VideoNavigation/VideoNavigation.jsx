import { useLanguage } from '../../contexts/LanguageContext';

export default function VideoNavigation({
  onPrev, onNext, canGoPrev, canGoNext, nextLabel
}) {
  const { dir, t } = useLanguage();
  return (
    <div className="video-nav">
      <button
        type="button"
        className="btn btn-outline"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label={t('videos.prevAria')}
      >
        {dir === 'rtl' ? '→' : '←'} {t('videos.prev')}
      </button>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label={nextLabel}
      >
        {nextLabel}
      </button>
    </div>
  );
}