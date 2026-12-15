export default function ProgressBar({ current, total }) {
  return (
    <div className="progress-bar-wrap" aria-label="Video progress">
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