'use client';
import dynamic from 'next/dynamic';
import { useRef, type CSSProperties, type ReactNode } from 'react';
import ClickSpark from './reactbits/ClickSpark';
import Safe from './Safe';
import { useInView, useStill } from '@/lib/hooks';
import { useFull } from '@/lib/quality';

const MagicRings = dynamic(() => import('./reactbits/MagicRings'), { ssr: false });
const MetaBalls = dynamic(() => import('./reactbits/MetaBalls'), { ssr: false });

// Kanvas dipasang sekali saat hampir terlihat dan tidak dibongkar-pasang lagi saat digulir:
// membuat kanvas WebGL berulang kali menghabiskan memori grafis dan bisa menutup paksa browser.
export function Rings() {
  const box = useRef<HTMLDivElement>(null), near = useInView(box, { margin: '300px', once: true }), full = useFull();
  return (
    <div ref={box} className="rings" aria-hidden="true">
      {full ? near ? <Safe><MagicRings color="#F6CF6B" colorTwo="#E9B949" ringCount={6} baseRadius={.26} radiusStep={.045} lineThickness={3} glow={.8} speed={.8} motion="pulse" maxDevicePixelRatio={1} /></Safe> : null : [0, 1, 2, 3].map((i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}
    </div>
  );
}

// [kiri %, ukuran rem, detik, mulai]
const BLOBS = [[6, 3.2, 9, 0], [17, 5.6, 13, -5], [29, 2.4, 8, -3], [38, 4.4, 11, -8], [50, 6.6, 15, -2], [62, 3, 9, -6], [71, 5.2, 12, -10], [83, 3.8, 10, -4], [93, 5, 14, -9]];
export function Slime() {
  const box = useRef<HTMLDivElement>(null), near = useInView(box, { margin: '300px', once: true }), still = useStill(), full = useFull();
  return (
    <div ref={box} className="slime" aria-hidden="true">
      {full ? near ? <Safe><MetaBalls color="#DDA032" cursorBallColor="#F6CF6B" motion="lava" ballCount={20} animationSize={34} speed={.35} cursorBallSize={3.2} clumpFactor={2} enableTransparency dpr={.9} paused={still} /></Safe> : null
        : BLOBS.map(([left, size, time, at]) => <i key={left} style={{ left: `${left}%`, width: `${size}rem`, animationDuration: `${time}s`, animationDelay: `${at}s` }} />)}
    </div>
  );
}
export function Sparks({ children }: { children: ReactNode }) {
  return <ClickSpark sparkColor={['#F6CF6B', '#DDA032', '#FFF6D6']} shape="dot" sparkCount={9} sparkSize={9} sparkRadius={34} gravity={60} duration={620} style={{ height: 'auto' }}>{children}</ClickSpark>;
}
