import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import type { Photo } from '../lib/types';

export default function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <section className="relative z-10 px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="MEMORIES"
        title="回忆照片墙"
        description="定格的瞬间，是时光写给我们的小情书。"
      />

      {photos.length === 0 ? (
        <p className="mt-14 text-center text-sm text-slate-400">照片即将上线…</p>
      ) : (
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {photos.map((p, i) => (
            <motion.figure
              key={p.id}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.12, ease: 'easeOut' }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold-300/15 bg-night-800"
            >
              <img
                src={p.image_url}
                alt={p.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-950/95 via-night-950/45 to-transparent px-4 pb-4 pt-12 text-xs text-gold-200 opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:text-sm">
                {p.caption}
              </figcaption>
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ boxShadow: 'inset 0 0 60px rgba(232,196,121,0.18)' }}
              />
            </motion.figure>
          ))}
        </div>
      )}
    </section>
  );
}
