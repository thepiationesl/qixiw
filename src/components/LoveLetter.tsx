import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import SectionHeading from './SectionHeading';
import type { CoupleProfile } from '../lib/types';
import { prefersReducedMotion } from '../lib/device';

export default function LoveLetter({ profile }: { profile: CoupleProfile }) {
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const body = profile.letter_body ?? '';
    if (prefersReducedMotion()) {
      setTyped(body);
      setDone(true);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(body.slice(0, i));
      if (i >= body.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 42);
    return () => clearInterval(id);
  }, [opened, profile.letter_body]);

  return (
    <section className="relative z-10 px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="A LETTER"
        title={profile.letter_title || '一封信'}
        description="有些话，想慢慢说给你听。"
      />

      <div className="mx-auto mt-14 max-w-2xl">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="envelope"
              onClick={() => setOpened(true)}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className="glass relative w-full rounded-3xl px-8 py-14 text-center md:py-16"
            >
              <span className="absolute left-5 top-5 text-gold-300/40" aria-hidden="true">✦</span>
              <span className="absolute bottom-5 right-5 text-gold-300/40" aria-hidden="true">✦</span>
              <span className="mx-auto grid size-16 place-items-center rounded-full border border-gold-300/45 bg-night-800 shadow-[0_0_30px_rgba(232,196,121,0.25)]">
                <MailOpen className="text-gold-300" size={26} />
              </span>
              <p className="mt-6 font-serif text-lg text-slate-100">一封来自星河的信</p>
              <p className="mt-2 text-xs tracking-[0.35em] text-gold-300/80">轻触拆开</p>
              <Heart
                className="mx-auto mt-6 size-4 fill-blush-300/80 text-blush-300/80"
                aria-hidden="true"
              />
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 26, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="glass relative rounded-3xl px-6 py-10 md:px-12 md:py-14"
            >
              <span className="absolute left-5 top-5 text-gold-300/40" aria-hidden="true">✦</span>
              <span className="absolute right-5 top-5 text-gold-300/40" aria-hidden="true">✦</span>
              <p className="whitespace-pre-line font-serif text-[15px] leading-8 text-slate-200/90 md:text-base md:leading-9">
                {typed}
                {!done && (
                  <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-gold-300 align-middle" />
                )}
              </p>
              {done && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="mt-10 text-right"
                >
                  <p className="font-brush text-xl text-gold-300 md:text-2xl">
                    {profile.letter_signature}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
