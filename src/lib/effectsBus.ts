export interface BurstOptions {
  x: number;
  y: number;
  count?: number;
  colors?: string[];
  power?: number;
  hearts?: boolean;
}

type Listener = (opts: BurstOptions) => void;

const listeners = new Set<Listener>();

export function onBurst(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function emitBurst(opts: BurstOptions): void {
  listeners.forEach((fn) => fn(opts));
}

export const BURST_COLORS = ['#f7e7c3', '#e8c479', '#f2b8cd', '#ffffff', '#cfe0ff'];
