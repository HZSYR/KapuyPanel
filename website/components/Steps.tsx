'use client';
import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

// Lendir mengalir melewati ketiga langkah mengikuti scroll.
export default function Steps({ steps }: { steps: string[][] }) {
  const box = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 85%', 'end 60%'] });
  const flow = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <div className="steps-box">
      <svg className="pipe" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60C150-20 250-20 400 60S650 140 800 60 1050-20 1200 60" /><motion.path className="flow" d="M0 60C150-20 250-20 400 60S650 140 800 60 1050-20 1200 60" style={{ pathLength: flow }} />
      </svg>
      <ol className="steps" ref={box}>{steps.map(([name, text]) => <li key={name} className="rise"><b>{name}</b><span>{text}</span></li>)}</ol>
    </div>
  );
}
