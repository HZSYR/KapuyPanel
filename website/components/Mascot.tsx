'use client';
import { useEffect, useId, useRef } from 'react';
import { base } from '@/lib/system';
import { useInView, useStill } from '@/lib/hooks';

// Matanya mengikuti kursor. Pupil digambar ulang di atas logo; koordinat memakai ukuran asli logo (1254).
const EYES = [[808, 447], [877, 442]];

export default function Mascot({ alt = '' }: { alt?: string }) {
  const box = useRef<HTMLDivElement>(null), pupils = useRef<SVGGElement>(null), still = useStill(), seen = useInView(box), eyes = useId();
  useEffect(() => {
    if (still || !seen) return;
    let frame = 0, x = 0, y = 0;
    const look = () => {
      frame = 0;
      const b = box.current!.getBoundingClientRect(), dx = x - (b.left + b.width * .67), dy = y - (b.top + b.height * .355), far = Math.hypot(dx, dy) || 1, pull = Math.min(1, far / 260);
      pupils.current!.style.transform = `translate(${(dx / far) * pull * 15}px, ${(dy / far) * pull * 9 + 3}px)`;
      box.current!.style.setProperty('--rx', `${Math.max(-1, Math.min(1, -dy / 700)) * 9}deg`);
      box.current!.style.setProperty('--ry', `${Math.max(-1, Math.min(1, dx / 900)) * 12}deg`);
    };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (!frame) frame = requestAnimationFrame(look); };
    addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener('pointermove', move); };
  }, [still, seen]);
  return (
    <div ref={box} className="mascot"><div className="jelly" onPointerDown={(e) => { const el = e.currentTarget; el.classList.remove('poke'); void el.offsetWidth; el.classList.add('poke'); }} onAnimationEnd={(e) => { if (e.animationName === 'poke') e.currentTarget.classList.remove('poke'); }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}/logo.webp`} width={960} height={960} alt={alt} fetchPriority={alt ? 'high' : 'low'} />
      <svg viewBox="0 0 1254 1254" aria-hidden="true">
        <defs>
          <clipPath id={eyes}><path d="M716 414 733 398 838 436 834 470 800 496 760 498 728 480 714 448Z" /><path d="M856 436 948 392 962 402 962 440 940 474 900 490 868 474 854 456Z" /></clipPath>
        </defs>
        <g clipPath={`url(#${eyes})`}>
          {EYES.map(([x, y]) => <circle key={x} cx={x} cy={y} r="29" fill="#FBF0B4" />)}
          <g ref={pupils} className="pupils">
            {EYES.map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="23" fill="#1A0D05" /><circle cx={x - 9} cy={y - 9} r="8" fill="#fff" /><circle cx={x + 8} cy={y + 9} r="4" fill="#C98B26" /></g>)}
          </g>
        </g>
      </svg>
    </div></div>
  );
}
