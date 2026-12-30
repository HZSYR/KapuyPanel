'use client';
import { useEffect, useId, useRef } from 'react';
import { useInView, useStill } from '@/lib/hooks';

// Tepi lendir yang menetes, seperti pita atas di aplikasinya. Tetesan memanjang di dekat kursor,
// dan klik menjatuhkan satu tetes. Digambar langsung ke DOM supaya React tidak ikut menggambar tiap frame.
const DRIPS = [[.035, 13, 46], [.085, 20, 118], [.17, 11, 34], [.245, 16, 78], [.33, 12, 30], [.41, 22, 104], [.475, 12, 44], [.55, 17, 66], [.62, 11, 28], [.69, 21, 128], [.755, 12, 40], [.83, 18, 90], [.895, 11, 32], [.955, 22, 112]];
const BASE = 34;

export default function Drips({ from = '#DDA032', to = '#B97C1E', shineColor = '#FFF6D6' }: { from?: string; to?: string; shineColor?: string }) {
  const goo = useId();
  const svg = useRef<SVGSVGElement>(null), fill = useRef<SVGPathElement>(null), edge = useRef<SVGPathElement>(null), shine = useRef<SVGPathElement>(null), drop = useRef<SVGEllipseElement>(null);
  const still = useStill(), seen = useInView(svg, { margin: '100px' });

  useEffect(() => {
    const el = svg.current!, live = DRIPS.map(([, , len]) => ({ y: len, v: 0 }));
    let width = 0, mouse = -9999, frame = 0, last = 0, fall: { x: number; y: number; v: number; r: number } | null = null;

    const draw = () => {
      const k = Math.min(1, .55 + width / 2400), show = width < 640 ? 2 : 1;
      let line = '', g = '', px = width + 60, py = BASE + 26 * k;
      // Dari kanan ke kiri: lengkung di antara dua tetesan, lalu tetesannya sendiri.
      const arch = (x: number, y: number) => { const span = px - x; line += `C${px} ${py - 30 * k} ${px - span * .22} ${BASE - 16} ${x + span * .5} ${BASE - 16}S${x} ${y - 30 * k} ${x} ${y}`; };
      for (let i = DRIPS.length - 1; i >= 0; i--) {
        if (i % show) continue;
        const c = DRIPS[i][0] * width, w = DRIPS[i][1] * k, neck = BASE + 26 * k, y = Math.max(neck + 4, BASE + live[i].y * k);
        arch(c + w, neck);
        line += `C${c + w * .82} ${neck + (y - neck) * .5} ${c + w * 1.08} ${y - w * .6} ${c + w} ${y}A${w} ${w} 0 0 1 ${c - w} ${y}C${c - w * 1.08} ${y - w * .6} ${c - w * .82} ${neck + (y - neck) * .5} ${c - w} ${neck}`;
        if (w > 8) g += `M${c - w * .45} ${y - w * .1}v${-Math.min(w * 1.1, 18)}`;
        px = c - w; py = neck;
      }
      arch(-60, BASE + 26 * k);
      const start = `${width + 60} ${BASE + 26 * k}`;
      fill.current!.setAttribute('d', `M${width + 60} -2L${start}${line}L-60 -2Z`);
      edge.current!.setAttribute('d', `M${start}${line}`);
      shine.current!.setAttribute('d', g);
      const o = drop.current!;
      o.style.display = fall ? '' : 'none';
      if (fall) { o.setAttribute('cx', `${fall.x}`); o.setAttribute('cy', `${fall.y}`); o.setAttribute('rx', `${fall.r * .82}`); o.setAttribute('ry', `${fall.r * 1.2}`); }
    };
    const size = new ResizeObserver(([e]) => { width = e.contentRect.width; draw(); });
    size.observe(el);
    if (still || !seen) return () => size.disconnect();

    const tick = (now: number) => {
      const dt = Math.min(.033, (now - last) / 1000 || .016);
      last = now;
      live.forEach((s, i) => {
        const near = Math.max(0, 1 - Math.abs(mouse - DRIPS[i][0] * width) / 170);
        const goal = DRIPS[i][2] * (1 + .07 * Math.sin(now / 1500 + i * 1.7)) + near * near * 62;
        s.v += ((goal - s.y) * 55 - s.v * 7.5) * dt;
        s.y += s.v * dt;
      });
      if (fall) { fall.v += 1500 * dt; fall.y += fall.v * dt; if (fall.y > 420) fall = null; }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); mouse = Math.abs(e.clientY - b.top) < 460 ? e.clientX - b.left : -9999; };
    const click = (e: PointerEvent) => {
      const b = el.getBoundingClientRect(), x = e.clientX - b.left;
      if (e.clientY > b.top + 60 || e.clientY < b.top - 700) return;
      const i = DRIPS.reduce((best, d, j) => (Math.abs(d[0] * width - x) < Math.abs(DRIPS[best][0] * width - x) ? j : best), 0);
      fall = { x: DRIPS[i][0] * width, y: BASE + live[i].y, v: 40, r: DRIPS[i][1] * .8 };
      live[i].v -= 900;
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', click, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => { size.disconnect(); cancelAnimationFrame(frame); removeEventListener('pointermove', move); removeEventListener('pointerdown', click); };
  }, [still, seen]);

  return (
    <svg ref={svg} className="drips" aria-hidden="true">
      <defs><linearGradient id={goo} x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient></defs>
      <path ref={fill} fill={`url(#${goo})`} />
      <path ref={edge} fill="none" stroke="#1C1007" strokeWidth="3.5" />
      <path ref={shine} fill="none" stroke={shineColor} strokeWidth="5" strokeLinecap="round" opacity=".85" />
      <ellipse ref={drop} fill={to} stroke="#1C1007" strokeWidth="3" style={{ display: 'none' }} />
    </svg>
  );
}
