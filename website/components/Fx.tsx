'use client';
import { Fragment, useEffect, useRef, type CSSProperties } from 'react';

// Elemen-elemen yang muncul perlahan saat masuk layar. Daftar selektornya sama persis
// dengan yang disembunyikan di globals.css, supaya tanpa JS / reduced-motion tetap tampil.
const SELECTOR = '.title, .rise';

export function Fx() {
  useEffect(() => {
    const els = document.querySelectorAll(SELECTOR);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    // Bagian yang jauh dari layar berhenti bergerak supaya prosesor dan baterai tidak terpakai.
    const rest = (entries: IntersectionObserverEntry[]) => entries.forEach((e) => e.target.toggleAttribute('data-off', !e.isIntersecting));
    const rooms = new IntersectionObserver(rest, { rootMargin: '200px 0px' }), parts = new IntersectionObserver(rest);
    document.querySelectorAll('.hero, .ground, .end').forEach((e) => rooms.observe(e));
    document.querySelectorAll('.job, .prompts, .board').forEach((e) => parts.observe(e));
    return () => { io.disconnect(); rooms.disconnect(); parts.disconnect(); };
  }, []);
  return null;
}

// Angka yang berhitung naik saat terlihat. Server merender nilai akhir (aman tanpa JS).
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
    let raf = 0, done = false;
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting || done) return;
      done = true; io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const p = Math.min(1, (t - t0) / 1100), e = 1 - (1 - p) ** 3; el.textContent = fmt(to * e); if (p < 1) raf = requestAnimationFrame(step); };
      el.textContent = '0'; raf = requestAnimationFrame(step);
    }), { rootMargin: '0px 0px -15% 0px' });
    io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [to]);
  return <span ref={ref} className={className}>{to.toLocaleString('en-US')}</span>;
}

// Judul yang jatuh per kata seperti jeli. Dibaca utuh oleh pembaca layar karena spasinya tetap ada.
// Bahasa Mandarin tidak memakai spasi, jadi potongannya ditandai dengan |.
export function Title({ children, as: Tag = 'h2' }: { children: string; as?: 'h1' | 'h2' }) {
  const cut = children.includes('|') ? '|' : ' ';
  return <Tag className={Tag === 'h1' ? 'plop' : 'title'}>{children.split(cut).map((w, i) => <Fragment key={i}>{i && cut === ' ' ? ' ' : ''}<span style={{ '--i': i } as CSSProperties}>{w}</span></Fragment>)}</Tag>;
}
