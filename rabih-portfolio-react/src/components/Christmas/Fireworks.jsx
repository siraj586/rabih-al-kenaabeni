import { useEffect, useRef } from 'react';

const COLORS = ['#d4af37', '#f5d77a', '#fff4d6', '#ffffff', '#b8892b'];
const GRAVITY = 140; // px / s²

// Gold fireworks drawn on one canvas. Units are px and seconds, so speed
// does not depend on the screen's refresh rate.
export default function Fireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const small = window.matchMedia('(max-width: 767px)').matches;
    const sparksPerBurst = small ? 36 : 64;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets = [];
    const sparks = [];
    let untilNextLaunch = 0.4;
    let last = performance.now();
    let raf = 0;

    const launch = () => {
      rockets.push({
        x: w * (0.12 + Math.random() * 0.76),
        y: h + 10,
        speed: h * (0.85 + Math.random() * 0.35),
        targetY: h * (0.12 + Math.random() * 0.3),
        color: COLORS[(Math.random() * COLORS.length) | 0]
      });
    };

    const explode = (r) => {
      for (let i = 0; i < sparksPerBurst; i++) {
        const angle = (i / sparksPerBurst) * Math.PI * 2 + Math.random() * 0.2;
        const speed = 70 + Math.random() * 170;
        const life = 1.1 + Math.random() * 0.8;
        sparks.push({
          x: r.x, y: r.y, px: r.x, py: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life, maxLife: life,
          color: Math.random() < 0.7 ? r.color : COLORS[(Math.random() * COLORS.length) | 0]
        });
      }
    };

    const frame = (time) => {
      // Cap dt so a background tab does not cause one giant jump when it comes back.
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;

      untilNextLaunch -= dt;
      if (untilNextLaunch <= 0) {
        launch();
        untilNextLaunch = 0.9 + Math.random() * 1.6;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        const prevY = r.y;
        r.y -= r.speed * dt;
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.x, prevY + 14);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (r.y <= r.targetY) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      const drag = Math.pow(0.985, dt * 60);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= drag;
        s.vy = s.vy * drag + GRAVITY * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks" aria-hidden="true" />;
}
