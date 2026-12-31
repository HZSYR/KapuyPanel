'use client';
import { useEffect, useRef, useState } from 'react';
import { base } from '@/lib/system';
import { dripPath, DRIPS } from '@/lib/drip';
import { startEffects } from '@/lib/quality';

// Layar pembuka: lendir naik sesuai berkas yang selesai dimuat, maskot mengapung di atasnya,
// lalu semuanya terangkat dan maskotnya jatuh ke halaman. Tampil sekali per kunjungan.
// Skrip kecil di layout yang memutuskan perlu tidaknya, sebelum halaman digambar.
const edge = dripPath(1600, DRIPS.map(([, , y]) => y));
const MIN = 1300, MAX = 4000;

export default function Loader() {
  const box = useRef<HTMLDivElement>(null), tide = useRef<HTMLDivElement>(null), text = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    clearTimeout((window as { __kp?: number }).__kp);   // halaman sudah hidup; pengaman tidak diperlukan
    try { sessionStorage.setItem('kp-in', '1'); } catch { /* penyimpanan diblokir */ }
    const effects = () => window.setTimeout(startEffects, 300);
    if (!root.classList.contains('loading')) { setGone(true); const id = effects(); return () => clearTimeout(id); }

    const image = (src: string) => { const i = new Image(); i.src = `${base}${src}`; return i.decode(); };
    const jobs = [document.fonts?.ready, image('/logo.webp'), image('/fx/molten.webp'), new Promise((r) => { if (document.readyState === 'complete') r(0); else addEventListener('load', r, { once: true }); })];
    let done = 0, shown = 0, closed = false;
    jobs.forEach((j) => Promise.resolve(j).catch(() => {}).finally(() => { done++; }));
    const t0 = performance.now(), later: number[] = [];

    // Timer, bukan requestAnimationFrame: tetap selesai walau tab dibuka di latar belakang.
    const paint = () => { text.current!.textContent = `${Math.round(shown)}%`; tide.current!.style.transform = `translateY(${86 - shown * .5}%)`; };
    const id = window.setInterval(() => {
      const t = performance.now() - t0, goal = t > MAX ? 100 : Math.min(done / jobs.length, t / MIN) * 100;
      shown = Math.min(100, shown + Math.max(goal - shown, 0) * .3 + (goal > shown ? .6 : 0));
      paint();
      if (shown < 100 || closed) return;
      closed = true;
      clearInterval(id);
      box.current!.classList.add('full');
      later.push(window.setTimeout(() => { box.current!.classList.add('up'); }, 420), window.setTimeout(() => root.classList.remove('loading'), 860), window.setTimeout(() => { setGone(true); startEffects(); }, 1500));
    }, 50);
    return () => { clearInterval(id); later.forEach(clearTimeout); root.classList.remove('loading'); };
  }, []);

  if (gone) return null;
  return (
    <div id="load" ref={box} aria-hidden="true">
      <div className="sea">
        <div className="tide" ref={tide}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/logo.webp`} width={960} height={960} alt="" />
          {[0, 1].map((i) => <svg key={i} className="wave" viewBox="0 0 2400 60" preserveAspectRatio="none"><path d={`M0 30${Array.from({ length: 6 }, () => 'q100 -36 200 0t200 0').join('')}V60H0Z`} /></svg>)}
        </div>
        <p><b>KapuyPanel</b><span ref={text}>0%</span></p>
      </div>
      <svg className="hem" viewBox="0 0 1600 180" preserveAspectRatio="xMidYMin slice"><path d={edge.fill} fill="#DDA032" /><path d={edge.edge} fill="none" stroke="#1C1007" strokeWidth="4" /><path d={edge.shine} fill="none" stroke="#FFF6D6" strokeWidth="5" strokeLinecap="round" /></svg>
    </div>
  );
}
