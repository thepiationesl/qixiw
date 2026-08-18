import { Heart } from 'lucide-react';
import type { CoupleProfile } from '../lib/types';

export default function Footer({ profile }: { profile: CoupleProfile }) {
  return (
    <footer className="relative z-10 border-t border-gold-300/10 px-6 py-12 text-center">
      <p className="font-serif text-sm text-slate-300/70">{profile.footer_text}</p>
      <p className="mt-3 flex items-center justify-center gap-2 text-xs text-gold-300/60">
        {profile.name1}
        <Heart size={11} className="fill-gold-300/70 text-gold-300/70" aria-hidden="true" />
        {profile.name2} · {new Date().getFullYear()} 七夕纪念
      </p>
    </footer>
  );
}
