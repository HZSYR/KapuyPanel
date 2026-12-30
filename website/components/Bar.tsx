'use client';
import { useEffect, useRef, type ReactNode } from 'react';

// Menu melayang: menyingkir saat halaman digulir turun, kembali saat digulir naik atau difokus keyboard.
export default function Bar({ children }: { children: ReactNode }) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    let last = scrollY;
    const move = () => { const y = scrollY; if (Math.abs(y - last) < 8) return; nav.current?.classList.toggle('away', y > last && y > 240); last = y; };
    addEventListener('scroll', move, { passive: true });
    return () => removeEventListener('scroll', move);
  }, []);
  return <nav ref={nav} className="bar" aria-label="KapuyPanel">{children}</nav>;
}
