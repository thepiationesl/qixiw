import { useEffect, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';
import { musicBox } from '../lib/musicBox';

export function startMusicIfPreferred(): void {
  try {
    if (localStorage.getItem('qx-music') !== 'off') {
      void musicBox.start();
    }
  } catch {
    void musicBox.start();
  }
}

export default function MusicToggle() {
  const [on, setOn] = useState(musicBox.playing);

  useEffect(() => {
    const id = setInterval(() => setOn(musicBox.playing), 800);
    return () => clearInterval(id);
  }, []);

  const toggle = async () => {
    const playing = await musicBox.toggle();
    setOn(playing);
    try {
      localStorage.setItem('qx-music', playing ? 'on' : 'off');
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      onClick={() => void toggle()}
      aria-label={on ? '关闭音乐' : '开启音乐'}
      className="glass fixed right-4 top-4 z-[70] grid size-11 place-items-center rounded-full text-gold-300 transition-all duration-300 hover:scale-110 hover:text-gold-200 md:right-6 md:top-6"
    >
      {on ? (
        <Music size={17} className="animate-[spin_7s_linear_infinite]" />
      ) : (
        <VolumeX size={17} />
      )}
    </button>
  );
}
