import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import type { Memory } from '../lib/types';

export default function StoryTimeline({ memories }: { memories: Memory[] }) {
  return (
    <section className="relative z-10 px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="OUR STORY"
        title="我们的故事"
        description="把每个平凡的日子，都过成值得收藏的纪念。"
      />

      {memories.length === 0 ? (
        <p className="mt-14 text-center text-sm text-slate-400">故事正在书写中…</p>
      ) : (
        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-gold-300/40 to-transparent md:left-1/2" />
          <div className="space-y-12 md:space-y-16">
            {memories.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className={`relative flex items-start pl-12 md:w-1/2 md:pl-0 ${
                    left ? 'md:pr-14 md:text-right' : 'md:ml-auto md:pl-14'
                  }`}
                >
                  <span
                    className={`absolute left-4 top-0 z-10 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-gold-300/50 bg-night-900 text-base shadow-[0_0_18px_rgba(232,196,121,0.35)] ${
                      left
                        ? 'md:left-auto md:right-0 md:translate-x-1/2'
                        : 'md:left-0 md:-translate-x-1/2'
                    }`}
                    aria-hidden="true"
                  >
                    {m.icon}
                  </span>
                  <div className="glass w-full rounded-2xl p-5 md:p-6">
                    <p className="text-[11px] tracking-[0.3em] text-gold-300/85">{m.memory_date}</p>
                    <h3 className="mt-2 font-serif text-lg text-slate-50 md:text-xl">{m.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300/80">{m.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
