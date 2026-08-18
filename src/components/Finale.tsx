import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { CoupleProfile } from '../lib/types';
import { emitBurst } from '../lib/effectsBus';
import { prefersReducedMotion } from '../lib/device';

export default function Finale({ profile }: { profile: CoupleProfile }) {
  const [lit, setLit] = useState(false);
  const [launching, setLaunching] = useState(false);

  const ignite = () => {
    if (launching) return;
    setLaunching(true);
    const reduced = prefersReducedMotion();
    if (!reduced) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      for (let i = 0; i < 11; i++) {
        setTimeout(() => {
          emitBurst({
            x: W * (0.12 + Math.random() * 0.76),
            y: H * (0.12 + Math.random() * 0.45),
            count: 30 + Math.floor(Math.random() * 16),
            hearts: i % 2 === 0,
            power: 1.15,
          });
        }, i * 360);
      }
    }
    setTimeout(
      () => {
        setLit(true);
        setLaunching(false);
      },
      reduced ? 250 : 4300
    );
  };

  return (
    <section className="relative z-10 px-6 py-28 text-center md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="mx-auto max-w-2xl"
      >
        <p className="text-[11px] tracking-[0.5em] text-gold-300/80">FOREVER</p>
        <h2 className="gold-gradient-text shimmer-text mt-5 font-brush text-4xl leading-snug md:text-5xl">
          {profile.finale_title}
        </h2>
        <p className="mt-6 text-sm text-slate-300/80 md:text-base">
          按下按钮，让整片银河为你们亮起。
        </p>

        <button onClick={ignite} disabled={launching} className="btn-gold mt-10">
          <Sparkles size={15} />
          {launching ? '银河正在亮起…' : lit ? '再点亮一次' : '为 TA 点亮整片银河'}
        </button>

        {lit && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}
            className="mt-12 font-serif text-lg leading-9 text-gold-200/95 md:text-xl md:leading-10"
          >
            {profile.finale_message}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
