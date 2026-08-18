import { motion } from 'framer-motion';
import { Heart, Loader2 } from 'lucide-react';
import type { CoupleProfile } from '../lib/types';

interface Props {
  profile: CoupleProfile | null;
  ready: boolean;
  onOpen: () => void;
}

const GATE_STARS = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: Math.random() < 0.8 ? 2 : 3,
  delay: Math.random() * 4,
  duration: 2.5 + Math.random() * 3,
}));

export default function IntroGate({ profile, ready, onOpen }: Props) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(120% 90% at 50% 10%, #1a2150 0%, #0c1130 45%, #050714 100%)',
      }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      {GATE_STARS.map((s) => (
        <span
          key={s.id}
          className="gate-star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      <div className="relative flex flex-col items-center px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-[11px] tracking-[0.5em] text-gold-300/80"
        >
          {profile?.event_label ?? '七夕 · 星河纪念'}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.9, ease: 'easeOut' }}
          className="relative mt-12"
        >
          <span className="pulse-ring absolute inset-0 rounded-full border border-gold-300/40" />
          <span
            className="pulse-ring absolute inset-0 rounded-full border border-gold-300/25"
            style={{ animationDelay: '1.2s' }}
          />
          <button
            onClick={onOpen}
            disabled={!ready}
            aria-label="开启纪念页"
            className="relative grid size-24 place-items-center rounded-full border-2 border-gold-300/60 bg-gradient-to-b from-night-700 to-night-900 shadow-[0_0_44px_rgba(232,196,121,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95 disabled:cursor-wait md:size-28"
          >
            {ready ? (
              <Heart className="fill-gold-300 text-gold-300 drop-shadow-[0_0_12px_rgba(232,196,121,0.8)]" size={34} />
            ) : (
              <Loader2 className="animate-spin text-gold-300" size={30} />
            )}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12"
        >
          <p className="font-serif text-xl text-slate-100 md:text-2xl">
            {profile ? (
              <>
                {profile.name1}
                <Heart className="mx-3 inline size-4 fill-blush-300 text-blush-300" />
                {profile.name2}
              </>
            ) : (
              '……'
            )}
          </p>
          <p className="mt-6 text-sm tracking-[0.4em] text-gold-200/90">
            {ready ? '轻触开启' : '正在折叠星光 · 请稍候'}
          </p>
          <p className="mt-3 text-xs text-slate-400">一封写给银河的情书</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute -bottom-16 text-[10px] tracking-[0.3em] text-slate-500"
        >
          建议开启声音 · 体验更佳
        </motion.p>
      </div>
    </motion.div>
  );
}
