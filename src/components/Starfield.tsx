import { useEffect, useRef } from 'react';
import { deviceTier, prefersReducedMotion } from '../lib/device';

interface Star {
  x: number;
  y: number;
  r: number;
  base: number;
  speed: number;
  phase: number;
  color: string;
  drift: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

const STAR_COLORS = ['#ffffff', '#ffffff', '#ffffff', '#ffe9c4', '#cfe0ff', '#f2b8cd'];

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tier = deviceTier();
    const reduced = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, tier === 'low' ? 1.25 : 1.5);
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let raf = 0;
    let w = 0;
    let h = 0;
    let nextMeteorAt = performance.now() + 2600;
    const start = performance.now();

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = w * h;
      const cap = tier === 'low' ? 130 : 260;
      const div = tier === 'low' ? 9000 : 4600;
      const count = Math.round(Math.min(cap, area / div));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.3 + Math.random() * (tier === 'low' ? 1.0 : 1.3),
        base: 0.25 + Math.random() * 0.6,
        speed: 0.4 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        drift: 0.004 + Math.random() * 0.012,
      }));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.globalAlpha = s.base;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const spawnMeteor = () => {
      const dir = Math.random() < 0.5 ? 1 : -1;
      const angle = ((18 + Math.random() * 20) * Math.PI) / 180;
      const speed = 7 + Math.random() * 6;
      meteors.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.45,
        vx: Math.cos(angle) * speed * dir,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 46 + Math.random() * 26,
      });
    };

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(s.phase + t * s.speed);
        ctx.globalAlpha = s.base * tw;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        s.y -= s.drift;
        if (s.y < -2) {
          s.y = h + 2;
          s.x = Math.random() * w;
        }
      }
      ctx.globalAlpha = 1;

      if (now >= nextMeteorAt && meteors.length < 2) {
        spawnMeteor();
        nextMeteorAt = now + 3200 + Math.random() * 5200;
      }
      meteors = meteors.filter(
        (m) => m.life < m.maxLife && m.x > -140 && m.x < w + 140 && m.y < h + 140
      );
      for (const m of meteors) {
        m.life++;
        m.x += m.vx;
        m.y += m.vy;
        const fade = 1 - m.life / m.maxLife;
        const tailX = m.x - m.vx * 9;
        const tailY = m.y - m.vy * 9;
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255,244,214,${(0.9 * fade).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255,244,214,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      raf = requestAnimationFrame(tick);
    };

    build();
    if (reduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(tick);
    }

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        build();
        if (reduced) drawStatic();
      });
    };
    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 z-0" aria-hidden="true" />;
}
