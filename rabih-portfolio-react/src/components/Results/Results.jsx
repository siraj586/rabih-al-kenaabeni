import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { STATS, STATS_YEAR, TRADE_IMAGES } from '../../data/results';
import { useLanguage } from '../../contexts/LanguageContext';

ensureGsap();

const hasTrades = TRADE_IMAGES.length > 0;

const fmt = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export default function Results() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const [active, setActive] = useState(null);
  const { t } = useLanguage();
  const altFor = (img) => t('results.tradeAlt', { n: img.id });

  useGSAP(() => {
    const root = scope.current;
    const nums = root.querySelectorAll('.stat-number');

    if (prefersReduced) {
      nums.forEach((el) => { el.textContent = fmt(Number(el.dataset.value), Number(el.dataset.decimals)); });
      return;
    }

    nums.forEach((el) => {
      const target = Number(el.dataset.value);
      const counter = { v: 0 };
      const decimals = Number(el.dataset.decimals);
      gsap.to(counter, {
        v: target,
        duration: 3.5,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = fmt(counter.v, decimals); },
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });

    gsap.from(root.querySelectorAll('.stat-card'), {
      y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: root.querySelector('.stats-grid'), start: 'top 85%', once: true }
    });

    if (!hasTrades) return;
    gsap.from(root.querySelectorAll('.trade-item'), {
      y: 60, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: root.querySelector('.trade-grid'), start: 'top 85%', once: true }
    });
  }, { scope, dependencies: [prefersReduced] });

  // Lightbox: close with Escape, lock page scroll while open.
  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    document.addEventListener('keydown', onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [active]);

  return (
    <section id="results" className="section results-section" ref={scope}>
      <div className="container">
        <h2 className="section-title">{t('results.title')}</h2>
        <p className="section-subtitle">{t(hasTrades ? 'results.subtitle' : 'results.subtitleNumbers')}</p>

        <h3 className="stats-heading">{t('stats.heading', { year: STATS_YEAR })}</h3>
        <div className="stats-grid">
          {STATS.map((s) => (
            <div className="stat-card" key={s.id}>
              <div className="stat-value">
                {s.prefix}
                <span className="stat-number" data-value={s.value} data-decimals={s.decimals || 0}>0</span>
                {s.suffix}
              </div>
              <div className="stat-label">{t(`stats.${s.id}`)}</div>
              {s.note && <div className="stat-note">{t(`stats.${s.id}.note`)}</div>}
            </div>
          ))}
        </div>

        {hasTrades && (
          <>
            <h3 className="results-subtitle">{t('results.trades')}</h3>
            <div className="trade-grid">
              {TRADE_IMAGES.map((img, i) => (
                <div className={`trade-item trade-${img.size}`} key={img.id}>
                  <button
                    type="button"
                    className="trade-thumb"
                    style={{ '--float-delay': `${-i * 1.3}s`, '--float-time': `${5 + (i % 3)}s` }}
                    onClick={() => setActive(img)}
                    aria-label={t('results.open', { alt: altFor(img) })}
                  >
                    <img src={img.src} alt={altFor(img)} loading="lazy" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        <p className="results-warning">{t('common.riskWarning')} {t('results.past')}</p>
      </div>

      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={altFor(active)}
          onClick={() => setActive(null)}
        >
          <button type="button" className="lightbox-close" aria-label={t('results.close')} onClick={() => setActive(null)}>×</button>
          <img src={active.src} alt={altFor(active)} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
