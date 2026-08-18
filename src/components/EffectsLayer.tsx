import { useEffect, useRef } from 'react';
import { BURST_COLORS, onBurst, type BurstOptions } from '../lib/effectsBus';
import { deviceTier, prefersReducedMotion } from '../lib/device';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  heart: boolean;
  rot: number;
  vrot: number;
}

const HEART_PATH = new Path2D(
  'M0 4 C0 2 -2 0 -4 0 C-7 0 -7 4 -7 4 C-7 7 -3 10 0 12 C3 10 7 7 7 4 C7 4 7 0 4 0 C2 0 0 2 0 4 Z'
);

export default function EffectsLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tier = deviceTier();
    const dpr = Math.min(window.devicePixelRatio || 1, tier === 'low' ? 1.25 : 1.5);
    const MAX_PARTICLES = tier === 'low' ? 260 : 520;
    let particles: Particle[] = [];
    let raf = 0;
    let running = false;

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (opts: BurstOptions) => {
      if (prefersReducedMotion()) return;
      const count = Math.min(opts.count ?? 30, 60);
      const power = opts.power ?? 1;
      const colors = opts.colors ?? BURST_COLORS;
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) break;
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.6 + Math.random() * 4.2) * power;
        const isHeart = !!opts.hearts && Math.random() < 0.45;
        particles.push({
          x: opts.x,
          y: opts.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2 * power,
          life: 0,
          maxLife: 60 + Math.random() * 50,
          size: isHeart ? 5 + Math.random() * 7 : 1.2 + Math.random() * 2.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          heart: isHeart,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.16,
        });
      }
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = 'lighter';
      particles = particles.filter((p) => p.life < p.maxLife);
      for (const p of particles) {
        p.life++;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        const t = p.life / p.maxLife;
        const alpha = t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3;
        ctx.globalAlpha = Math.max(alpha, 0);
        if (p.heart) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          const s = p.size / 12;
          ctx.scale(s, s);
          ctx.translate(0, -6);
          ctx.fillStyle = p.color;
          ctx.fill(HEART_PATH);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
          ctx.globalAlpha = Math.max(alpha * 0.18, 0);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (particles.length > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        running = false;
      }
    };

    const off = onBurst(spawn);
    return () => {
      off();
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-40" aria-hidden="true" />
  );
}
