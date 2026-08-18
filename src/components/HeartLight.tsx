import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { fetchHearts, postHeartTap } from '../lib/api';
import { emitBurst } from '../lib/effectsBus';

export default function HeartLight() {
  const [count, setCount] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    fetchHearts()
      .then((h) => setCount(h.tap_count))
      .catch(() => setCount(0));
  }, []);

  const tap = async () => {
    if (sending) return;
    setSending(true);
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      emitBurst({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        count: 26,
        hearts: true,
        power: 0.9,
      });
    }
    setCount((c) => (c ?? 0) + 1);
    try {
      const updated = await postHeartTap();
      setCount(updated.tap_count);
    } catch {
      /* keep optimistic count */
    }
    setSending(false);
  };

  return (
    <section className="relative z-10 px-6 py-20 md:py-28">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <p className="text-[11px] tracking-[0.5em] text-gold-300/80">LIGHT OF LOVE</p>
        <h2 className="text-glow-gold mt-4 font-serif text-2xl text-slate-50 md:text-3xl">
          点亮一颗心动
        </h2>
        <p className="mt-3 text-sm text-slate-300/70">每点一次，银河里就多一颗为你们亮起的星</p>

        <motion.button
          ref={btnRef}
          onClick={() => void tap()}
          whileTap={{ scale: 0.88 }}
          aria-label="点亮心动"
          className="relative mt-10 grid size-28 place-items-center rounded-full border border-blush-300/40 bg-[radial-gradient(circle_at_35%_30%,rgba(242,184,205,0.5),rgba(232,154,181,0.18)_55%,rgba(10,15,38,0.9))] shadow-[0_0_50px_rgba(242,184,205,0.4)] transition-shadow duration-300 hover:shadow-[0_0_70px_rgba(242,184,205,0.55)] md:size-32"
        >
          <span className="pulse-ring absolute inset-0 rounded-full border border-blush-300/50" />
          <Heart
            className="fill-gold-200 text-gold-200 drop-shadow-[0_0_16px_rgba(247,231,195,0.9)]"
            size={44}
          />
        </motion.button>

        <p className="mt-8 text-sm text-slate-300/80">
          已有
          <span className="gold-gradient-text mx-2 font-display text-2xl tabular-nums md:text-3xl">
            {count === null ? '…' : count.toLocaleString()}
          </span>
          次心动被点亮
        </p>
      </div>
    </section>
  );
}
