import { motion } from 'framer-motion';

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="mx-auto max-w-2xl text-center"
    >
      <p className="text-[11px] tracking-[0.5em] text-gold-300/80">{eyebrow}</p>
      <h2 className="text-glow-gold mt-4 font-serif text-3xl text-slate-50 md:text-4xl">{title}</h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-3 text-gold-300/60">
        <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-300/60" />
        <span className="text-xs">✦</span>
        <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-300/60" />
      </div>
      {description && (
        <p className="mt-5 text-sm text-slate-300/75 md:text-base">{description}</p>
      )}
    </motion.div>
  );
}
