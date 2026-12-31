'use client';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import Safe from './Safe';
import { useInView, useStill } from '@/lib/hooks';
import { useFull } from '@/lib/quality';

const MoltenMetal = dynamic(() => import('./reactbits/MoltenMetal'), { ssr: false });

// Gambar diam selalu ada di bawah; kanvasnya menyusul hanya di komputer yang kuat.
export default function Molten() {
  const box = useRef<HTMLDivElement>(null), seen = useInView(box), still = useStill(), full = useFull();
  return (
    <div ref={box} className="molten" aria-hidden="true">
      <i />
      {full ? <Safe><MoltenMetal colors={['#C28522', '#F6CF6B', '#FFF6D6']} coreColor="#FFF6D6" backgroundColor="#C28522" speed={.22} scale={2} detail={2} glow={7} haze={1} grain={0} dpr={.75} mouseStrength={.5} intro={false} paused={still || !seen} /></Safe> : null}
    </div>
  );
}
