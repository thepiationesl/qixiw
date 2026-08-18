export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

export function deviceTier(): 'low' | 'high' {
  if (typeof navigator === 'undefined') return 'high';
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 8;
  const mem = nav.deviceMemory ?? 8;
  const smallScreen = typeof window !== 'undefined' && window.innerWidth < 820;
  return cores <= 4 || mem <= 4 || smallScreen ? 'low' : 'high';
}
