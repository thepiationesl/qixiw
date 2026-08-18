import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import type { CoupleProfile } from '../lib/types';

function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export default function Hero({ profile }: { profile: CoupleProfile }) {
  const now = useNow(1000);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const opacity = useTransform(scrollY, [0, 560], [1, 0.15]);

  const days = Math.max(
    0,
    Math.floor((now.getTime() - new Date(profile.anniversary_date).getTime()) / 86400000) + 1
  );

  const [displayDays, setDisplayDays] = useState(0);
  const counted = useRef(false);
  useEffect(() => {
    if (days <= 0) {
      setDisplayDays(0);
      return;
    }
    if (counted.current) {
      setDisplayDays(days);
      return;
    }
    counted.current = true;
    const startTs = performance.now();
    const dur = 2200;
    const step = (t: number) => {
      const p = Math.min(1, (t - startTs) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayDays(Math.round(days * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [days]);

  const target = useMemo(() => {
    const d = new Date(profile.qixi_date);
    while (d.getTime() <= now.getTime()) d.setFullYear(d.getFullYear() + 1);
    return d;
  }, [profile.qixi_date, now]);

  const diff = Math.max(0, target.getTime() - now.getTime());
  const cells = [
    { v: Math.floor(diff / 86400000), l: '天' },
    { v: Math.floor(diff / 3600000) % 24, l: '时' },
    { v: Math.floor(diff / 60000) % 60, l: '分' },
    { v: Math.floor(diff / 1000) % 60, l: '秒' },
  ];

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 py-20 text-center">
      <motion.div style={{ y, opacity }} className="relative z-10 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="text-[11px] tracking-[0.55em] text-gold-300/80"
        >
          {profile.event_label}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-7 font-serif text-4xl leading-tight md:text-6xl"
        >
          <span className="gold-gradient-text shimmer-text text-glow-gold">{profile.name1}</span>
          <Heart
            className="mx-3 inline-block size-5 fill-blush-300 text-blush-300 drop-shadow-[0_0_10px_rgba(242,184,205,0.8)] md:mx-5 md:size-7"
            aria-hidden="true"
          />
          <span className="gold-gradient-text shimmer-text text-glow-gold">{profile.name2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-7 font-brush text-2xl text-gold-200/95 md:text-3xl"
        >
          {profile.headline}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-3 max-w-xl text-sm leading-7 text-slate-300/80 md:text-base"
        >
          {profile.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9 }}
          className="glass mt-12 rounded-3xl px-10 py-6 md:px-14 md:py-7"
        >
          <p className="text-[11px] tracking-[0.4em] text-slate-300/70">我们已经一起走过</p>
          <p className="gold-gradient-text mt-2 font-display text-5xl tabular-nums md:text-6xl">
            {displayDays.toLocaleString()}
          </p>
          <p className="mt-1 text-sm tracking-[0.3em] text-gold-300/85">天</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.9 }}
          className="mt-9"
        >
          <p className="text-[11px] tracking-[0.4em] text-slate-300/70">距离七夕</p>
          <div className="mt-3 flex items-center gap-2 md:gap-3">
            {cells.map((c) => (
              <div
                key={c.l}
                className="glass flex w-16 flex-col items-center rounded-2xl py-3 md:w-20 md:py-4"
              >
                <span className="font-display text-2xl tabular-nums text-gold-200 md:text-3xl">
                  {String(c.v).padStart(2, '0')}
                </span>
                <span className="mt-1 text-[10px] tracking-[0.3em] text-slate-300/70">{c.l}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-7 z-10"
        animate={{ y: [0, 9, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <ChevronDown className="text-gold-300/70" size={22} />
      </motion.div>
    </section>
  );
}
