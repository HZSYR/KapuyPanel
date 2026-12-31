'use client';
import { useEffect, useRef } from 'react';
import { useInView, useStill } from '@/lib/hooks';

// Gelembung di samping maskot: contoh permintaan yang diketik bergantian.
export default function HeroTalk({ asks }: { asks: string[] }) {
  const box = useRef<HTMLDivElement>(null), out = useRef<HTMLSpanElement>(null), seen = useInView(box), still = useStill();
  useEffect(() => {
    const el = out.current!;
    if (still) { el.textContent = asks[0]; return; }
    if (!seen) return;
    const texts = asks.map((a) => Array.from(a));
    let i = 0, n = 0, back = false, id = 0;
    const step = () => {
      const t = texts[i];
      n += back ? -2 : 1;
      el.textContent = t.slice(0, Math.max(0, n)).join('');
      let wait = back ? 26 : 42;
      if (!back && n >= t.length) { back = true; wait = 2600; }
      else if (back && n <= 0) { back = false; n = 0; i = (i + 1) % texts.length; wait = 350; }
      id = window.setTimeout(step, wait);
    };
    id = window.setTimeout(step, 300);
    return () => clearTimeout(id);
  }, [asks, seen, still]);
  return <div className="talkover" aria-hidden="true" ref={box}><div className="ask"><span ref={out} /><i className="caret" /></div></div>;
}
