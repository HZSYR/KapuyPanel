'use client';
import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react';

const query = '(prefers-reduced-motion: reduce)';
export const useStill = () => useSyncExternalStore(
  (f) => { const m = matchMedia(query); m.addEventListener('change', f); return () => m.removeEventListener('change', f); },
  () => matchMedia(query).matches,
  () => true,   // server: diam dulu, gerak menyusul
);

export function useInView(ref: RefObject<Element | null>, { once = false, margin = '0px' } = {}) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (e.isIntersecting && once) o.disconnect(); }, { rootMargin: margin });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [ref, once, margin]);
  return seen;
}
