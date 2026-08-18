import type { CoupleProfile, HeartCount, Memory, Photo, Wish } from './types';

async function parse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let msg = `请求失败（${res.status}）`;
    try {
      const j = await res.json();
      if (j && typeof j === 'object' && 'error' in j && j.error) msg = String(j.error);
    } catch {
      /* keep default message */
    }
    throw new Error(msg);
  }
  return res.json() as Promise<T>;
}

export const fetchProfile = () => fetch('/api/profile').then((r) => parse<CoupleProfile>(r));
export const fetchMemories = () => fetch('/api/memories').then((r) => parse<Memory[]>(r));
export const fetchGallery = () => fetch('/api/gallery').then((r) => parse<Photo[]>(r));
export const fetchWishes = () => fetch('/api/wishes').then((r) => parse<Wish[]>(r));
export const fetchHearts = () => fetch('/api/hearts').then((r) => parse<HeartCount>(r));

export const postWish = (author: string, message: string) =>
  fetch('/api/wishes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ author, message }),
  }).then((r) => parse<Wish>(r));

export const postHeartTap = () =>
  fetch('/api/hearts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }).then((r) => parse<HeartCount>(r));
