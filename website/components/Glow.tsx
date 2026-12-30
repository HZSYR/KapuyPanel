'use client';
import dynamic from 'next/dynamic';
import { useRef, type ReactNode } from 'react';
import ClickSpark from './reactbits/ClickSpark';
import { useInView, useStill } from '@/lib/hooks';

const MagicRings = dynamic(() => import('./reactbits/MagicRings'), { ssr: false });
const MetaBalls = dynamic(() => import('./reactbits/MetaBalls'), { ssr: false });

// Kanvas WebGL hanya dipasang saat hampir terlihat, supaya halaman tetap ringan.
export function Rings() {
  const box = useRef<HTMLDivElement>(null), seen = useInView(box, { margin: '300px' });
  return <div ref={box} className="rings" aria-hidden="true">{seen ? <MagicRings color="#F6CF6B" colorTwo="#E9B949" ringCount={6} baseRadius={.26} radiusStep={.045} lineThickness={3} glow={.8} speed={.8} motion="pulse" maxDevicePixelRatio={1.5} /> : null}</div>;
}
export function Slime() {
  const box = useRef<HTMLDivElement>(null), seen = useInView(box, { margin: '300px' }), still = useStill();
  return <div ref={box} className="slime" aria-hidden="true">{seen ? <MetaBalls color="#DDA032" cursorBallColor="#F6CF6B" motion="lava" ballCount={30} animationSize={34} speed={.35} cursorBallSize={3.2} clumpFactor={2} enableTransparency dpr={1.25} paused={still} /> : null}</div>;
}
export function Sparks({ children }: { children: ReactNode }) {
  return <ClickSpark sparkColor={['#F6CF6B', '#DDA032', '#FFF6D6']} shape="dot" sparkCount={9} sparkSize={9} sparkRadius={34} gravity={60} duration={620} style={{ height: 'auto' }}>{children}</ClickSpark>;
}
