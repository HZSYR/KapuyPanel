'use client';
import { useRef } from 'react';
import MoltenMetal from './reactbits/MoltenMetal';
import { useInView, useStill } from '@/lib/hooks';

export default function Molten() {
  const box = useRef<HTMLDivElement>(null), seen = useInView(box), still = useStill();
  return (
    <div ref={box} className="molten" aria-hidden="true">
      <MoltenMetal colors={['#C28522', '#F6CF6B', '#FFF6D6']} coreColor="#FFF6D6" backgroundColor="#C28522" speed={.22} scale={2} detail={2} glow={7} haze={1} grain={0} dpr={1.25} mouseStrength={.5} intro={false} paused={still || !seen} />
    </div>
  );
}
