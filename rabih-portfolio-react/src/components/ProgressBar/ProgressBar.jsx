import { useLanguage } from '../../contexts/LanguageContext';

export default function ProgressBar({ current, total }) {
  const { t } = useLanguage();
  return (
    <div className="progress-bar-wrap" aria-label={t('videos.progress')}>
      <div className="progress-steps" role="presentation">
        {Array.from({ length: total }).map((_, i) => {
          const step = i + 1;
          const cls =
            step < current ? 'completed' : step === current ? 'current' : '';
          return <div key={i} className={`progress-step ${cls}`} />;
        })}
      </div>
      <div className="progress-label">{current} / {total}</div>
    </div>
  );
}