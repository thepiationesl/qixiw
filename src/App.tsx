import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import Starfield from './components/Starfield';
import EffectsLayer from './components/EffectsLayer';
import IntroGate from './components/IntroGate';
import MusicToggle, { startMusicIfPreferred } from './components/MusicToggle';
import Hero from './components/Hero';
import StoryTimeline from './components/StoryTimeline';
import Gallery from './components/Gallery';
import LoveLetter from './components/LoveLetter';
import HeartLight from './components/HeartLight';
import WishWall from './components/WishWall';
import Finale from './components/Finale';
import Footer from './components/Footer';
import { fetchGallery, fetchMemories, fetchProfile } from './lib/api';
import type { CoupleProfile, Memory, Photo } from './lib/types';

function Nebula() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <div
        className="nebula left-[-20%] top-[-15%] h-[55vh] w-[70vw]"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.32), transparent 65%)' }}
      />
      <div
        className="nebula nebula-delay right-[-25%] top-[20%] h-[60vh] w-[75vw]"
        style={{ background: 'radial-gradient(circle, rgba(232,196,121,0.16), transparent 65%)' }}
      />
      <div
        className="nebula nebula-delay-2 bottom-[-25%] left-[5%] h-[60vh] w-[80vw]"
        style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.14), transparent 65%)' }}
      />
    </div>
  );
}

export default function App() {
  const [profile, setProfile] = useState<CoupleProfile | null>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [gateOpen, setGateOpen] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [p, m, g] = await Promise.all([fetchProfile(), fetchMemories(), fetchGallery()]);
      setProfile(p);
      setMemories(m);
      setPhotos(g);
    } catch (e) {
      setError(e instanceof Error ? e.message : '加载失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    document.body.style.overflow = gateOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [gateOpen]);

  const openGate = () => {
    setGateOpen(false);
    startMusicIfPreferred();
    window.scrollTo({ top: 0 });
  };

  const ready = !loading && !!profile && !error;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-night-950 font-serif text-slate-100">
      <Starfield />
      <Nebula />
      <EffectsLayer />
      {!gateOpen && <MusicToggle />}

      <AnimatePresence>
        {gateOpen && !error && (
          <IntroGate key="gate" profile={profile} ready={ready} onOpen={openGate} />
        )}
      </AnimatePresence>

      {error ? (
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p className="font-serif text-lg text-slate-200">星光暂时被云遮住了</p>
          <p className="mt-2 text-sm text-slate-400">{error}</p>
          <button onClick={() => void load()} className="btn-gold mt-8">
            重新点亮
          </button>
        </div>
      ) : !ready ? (
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <Loader2 className="animate-spin text-gold-300" size={28} />
          <p className="mt-4 text-sm tracking-[0.3em] text-gold-300/80">正在点亮星河…</p>
        </div>
      ) : (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: gateOpen ? 0 : 1 }}
          transition={{ duration: 1.1, delay: gateOpen ? 0 : 0.25 }}
          className="relative z-10"
        >
          <Hero profile={profile} />
          <StoryTimeline memories={memories} />
          <Gallery photos={photos} />
          <LoveLetter profile={profile} />
          <HeartLight />
          <WishWall />
          <Finale profile={profile} />
          <Footer profile={profile} />
        </motion.main>
      )}
    </div>
  );
}
