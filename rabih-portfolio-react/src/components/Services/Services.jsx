import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

ensureGsap();

const SERVICES = [
  { id: 1, number: '01', title: 'Trading courses', description: 'From the basics to reading charts.', side: 'left' },
  { id: 2, number: '02', title: 'Risk management', description: 'Position size and stop loss.', side: 'right' },
  { id: 3, number: '03', title: 'One-on-one support', description: 'Sessions for questions and reviewing mistakes.', side: 'left' },
  { id: 4, number: '04', title: 'TTMM Indicator - Paid', description: 'Our own indicator to help you read the chart.', side: 'right' }
];

export default function Services() {
  const scope = useRef(null);
  const itemsRef = useRef([]);
  const markersRef = useRef([]);
  const dotRef = useRef(null);
  const fillRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  useGSAP(() => {
    const container = scope.current;
    const items = itemsRef.current.filter(Boolean);
    const markers = markersRef.current.filter(Boolean);
    const dot = dotRef.current;
    const fill = fillRef.current;
    if (!container || !items.length || !dot || !fill) return;

    const computeCenters = () => {
      const cr = container.getBoundingClientRect();
      return items.map((item) => {
        const r = item.getBoundingClientRect();
        return r.top - cr.top + r.height / 2;
      });
    };

    let centers = computeCenters();
    markers.forEach((m, i) => { m.style.top = `${centers[i]}px`; });

    if (prefersReduced) {
      const first = centers[0];
      const last = centers[centers.length - 1];
      dot.style.top = `${last}px`;
      fill.style.top = `${first}px`;
      fill.style.height = `${last - first}px`;
      items.forEach((it) => it.classList.add('active'));
      markers.forEach((m) => m.classList.add('active'));
      return;
    }

    const setDotTop = gsap.quickSetter(dot, 'top', 'px');
    const setFillTop = gsap.quickSetter(fill, 'top', 'px');
    const setFillHgt = gsap.quickSetter(fill, 'height', 'px');

    setDotTop(centers[0]);
    setFillTop(centers[0]);
    setFillHgt(0);

    let activeIndex = 0;
    items.forEach((it, i) => it.classList.toggle('active', i === 0));
    markers.forEach((m, i) => m.classList.toggle('active', i === 0));

    const update = (progress) => {
      const first = centers[0];
      const last = centers[centers.length - 1];
      const dotY = first + (last - first) * progress;
      setDotTop(dotY);
      setFillTop(first);
      setFillHgt(Math.max(0, dotY - first));

      let idx = 0;
      for (let i = 0; i < centers.length; i++) {
        if (dotY >= centers[i] - 8) idx = i;
      }
      if (idx !== activeIndex) {
        activeIndex = idx;
        items.forEach((it, i) => it.classList.toggle('active', i === idx));
        markers.forEach((m, i) => m.classList.toggle('active', i === idx));
      }
    };

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top 60%',
      end: 'bottom 40%',
      scrub: true,
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => {
        centers = computeCenters();
        markers.forEach((m, i) => { m.style.top = `${centers[i]}px`; });
        self.update();
      }
    });

    update(st.progress || 0);
  }, { scope, dependencies: [prefersReduced] });

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <h2 className="section-title">Services</h2>
        <p className="section-subtitle">Sample services, to be confirmed</p>

        <div className="timeline" ref={scope}>
          <div className="timeline-line" />
          <div className="timeline-fill" ref={fillRef} />
          <div className="timeline-dot" ref={dotRef} />

          {SERVICES.map((s, i) => (
            <div key={s.id} style={{ display: 'contents' }}>
              <div
                className="service-marker"
                ref={(el) => { markersRef.current[i] = el; }}
                aria-hidden="true"
              />
              <div
                className={`service-item ${s.side}`}
                ref={(el) => { itemsRef.current[i] = el; }}
              >
                <span className="service-number">{s.number}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}