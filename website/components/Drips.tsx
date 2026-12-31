'use client';
import { useEffect, useId, useRef } from 'react';
import { BASE, DRIPS, dripPath } from '@/lib/drip';
import { useInView, useStill } from '@/lib/hooks';
import { useFull } from '@/lib/quality';

// Tepi lendir yang menetes, seperti pita atas di aplikasinya. Tetesan memanjang di dekat kursor,
// dan klik menjatuhkan satu tetes. Digambar langsung ke DOM supaya React tidak ikut menggambar tiap frame.
export default function Drips({ from = '#DDA032', to = '#B97C1E', shineColor = '#FFF6D6' }: { from?: string; to?: string; shineColor?: string }) {
  const goo = useId();
  const svg = useRef<SVGSVGElement>(null), fill = useRef<SVGPathElement>(null), edge = useRef<SVGPathElement>(null), shine = useRef<SVGPathElement>(null), drop = useRef<SVGEllipseElement>(null);
  const still = !useFull(), quiet = useStill(), seen = useInView(svg, { margin: '100px' });   // di perangkat ringan bentuknya diam dan CSS yang mengayunnya

  useEffect(() => {
    const el = svg.current!, live = DRIPS.map(([, , len]) => ({ y: len, v: 0 }));
    let width = 0, mouse = -9999, frame = 0, last = 0, fall: { x: number; y: number; v: number; r: number } | null = null;

    const draw = () => {
      const d = dripPath(width, live.map((l) => l.y));
      fill.current!.setAttribute('d', d.fill);
      edge.current!.setAttribute('d', d.edge);
      shine.current!.setAttribute('d', d.shine);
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
    <svg ref={svg} className={still && !quiet ? 'drips sway' : 'drips'} aria-hidden="true">
      <defs><linearGradient id={goo} x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient></defs>
      <path ref={fill} fill={`url(#${goo})`} />
      <path ref={edge} fill="none" stroke="#1C1007" strokeWidth="3.5" />
      <path ref={shine} fill="none" stroke={shineColor} strokeWidth="5" strokeLinecap="round" opacity=".85" />
      <ellipse ref={drop} fill={to} stroke="#1C1007" strokeWidth="3" style={{ display: 'none' }} />
    </svg>
  );
}
