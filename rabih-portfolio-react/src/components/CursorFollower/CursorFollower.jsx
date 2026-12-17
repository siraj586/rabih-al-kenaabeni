import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

// What counts as "clickable": the ring grows over these.
const INTERACTIVE = 'a, button, [role="button"], label, select, summary';
const TEXT_FIELD = 'input, textarea, [contenteditable="true"]';
const FOLLOW = 0.2; // 0..1 per frame at 60fps: higher = sticks closer to the mouse

// A small gold ring that follows the mouse with a soft delay.
// Only on devices with a real mouse; off for touch screens and reduced motion.
export default function CursorFollower() {
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)');
  const prefersReduced = usePrefersReducedMotion();
  const ringRef = useRef(null);
  const enabled = hasMouse && !prefersReduced;

  useEffect(() => {
    if (!enabled) return undefined;
    const ring = ringRef.current;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let raf = 0;
    let last = 0;
    let started = false;

    const frame = (time) => {
      const dt = last ? Math.min((time - last) / 16.67, 4) : 1;
      last = time;
      // Frame-rate independent easing toward the mouse.
      const k = 1 - Math.pow(1 - FOLLOW, dt);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;

      // Stop the loop once the ring has caught up, so it costs nothing while idle.
      if (Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1) {
        raf = 0;
        last = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!started) {
        // First move: jump straight to the mouse instead of flying in from the corner.
        pos.x = target.x;
        pos.y = target.y;
        started = true;
      }
      ring.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      ring.classList.toggle('is-hover', Boolean(el?.closest(INTERACTIVE)));
      ring.classList.toggle('is-text', Boolean(el?.closest(TEXT_FIELD)));
    };

    const onLeave = (e) => {
      if (!e.relatedTarget) ring.classList.remove('is-visible');
    };
    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onLeave, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor-follower" ref={ringRef} aria-hidden="true">
      <span />
    </div>
  );
}
