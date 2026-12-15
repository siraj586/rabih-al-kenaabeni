export default function VideoNavigation({
  onPrev, onNext, canGoPrev, canGoNext, nextLabel
}) {
  return (
    <div className="video-nav">
      <button
        type="button"
        className="btn btn-outline"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label="Previous video"
      >
        ← Previous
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