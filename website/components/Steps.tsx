'use client';
import { useEffect, useRef, useState } from 'react';
import { base } from '@/lib/system';
import { useInView, useStill } from '@/lib/hooks';

// Gambar tiap langkah memperagakan langkahnya. Keadaan diamnya adalah hasil akhir,
// jadi tanpa animasi pun gambarnya tetap lengkap.
const arts = [
  <svg key="unzip" viewBox="0 0 320 200">
    <g className="exe a"><rect x="38" y="24" width="112" height="70" rx="12" fill="#FBF0C4" stroke="#1C1007" strokeWidth="5" /><path d="M38 46h112" stroke="#1C1007" strokeWidth="5" /><circle cx="52" cy="35" r="4" fill="#931028" /><circle cx="66" cy="35" r="4" fill="#DDA032" /><image href={`${base}/logo.webp`} x="75" y="50" width="38" height="38" /></g>
    <g className="exe b"><rect x="172" y="24" width="112" height="70" rx="12" fill="#FBF0C4" stroke="#1C1007" strokeWidth="5" /><path d="M172 46h112" stroke="#1C1007" strokeWidth="5" /><circle cx="186" cy="35" r="4" fill="#931028" /><circle cx="200" cy="35" r="4" fill="#DDA032" /><g className="gear"><circle cx="228" cy="69" r="11" fill="none" stroke="#8A5712" strokeWidth="7" /><path d="M228 51v6M228 81v6M210 69h6M240 69h6M215.5 56.5l4 4M236.5 77.5l4 4M240.5 56.5l-4 4M219.5 77.5l-4 4" stroke="#8A5712" strokeWidth="6" strokeLinecap="round" /></g></g>
    <g className="zip"><path d="M84 112h56l14 16h82a12 12 0 0 1 12 12v38a12 12 0 0 1-12 12H84a12 12 0 0 1-12-12v-54a12 12 0 0 1 12-12Z" fill="#931028" stroke="#1C1007" strokeWidth="5" strokeLinejoin="round" /><path d="M160 130v34" stroke="#F6CF6B" strokeWidth="9" strokeDasharray="6 5" /><rect className="pull" x="150" y="160" width="20" height="20" rx="5" fill="#F6CF6B" stroke="#1C1007" strokeWidth="4" /></g>
  </svg>,
  <svg key="login" viewBox="0 0 320 200">
    <rect x="62" y="14" width="196" height="172" rx="16" fill="#FBF0C4" stroke="#1C1007" strokeWidth="5" /><path d="M62 44h196" stroke="#1C1007" strokeWidth="5" /><circle cx="80" cy="29" r="5" fill="#931028" /><circle cx="96" cy="29" r="5" fill="#DDA032" />
    <rect x="82" y="60" width="156" height="30" rx="9" fill="#fff" stroke="#1C1007" strokeWidth="4" /><path className="user" d="M97 75h62" stroke="#8A5712" strokeWidth="8" strokeLinecap="round" pathLength="1" />
    <rect x="82" y="100" width="156" height="30" rx="9" fill="#fff" stroke="#1C1007" strokeWidth="4" /><g className="dots" fill="#1C1007">{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={100 + i * 17} cy="115" r="5.5" style={{ animationDelay: `${.9 + i * .13}s` }} />)}</g>
    <g className="enter"><rect x="82" y="141" width="156" height="32" rx="10" fill="#B9C95A" stroke="#1C1007" strokeWidth="4" /><path className="tick" d="M147 157l9 9 17-18" fill="none" stroke="#1C1007" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" /></g>
  </svg>,
  <svg key="plug" viewBox="0 0 320 200">
    {['M160 104C160 60 52 92 52 50', 'M160 104V50', 'M160 104C160 60 268 92 268 50'].map((d, i) => <g key={d}><path d={d} fill="none" stroke="#1C1007" strokeWidth="15" strokeLinecap="round" /><path className="cable" d={d} fill="none" stroke="#F6CF6B" strokeWidth="7" strokeLinecap="round" pathLength="1" style={{ animationDelay: `${.3 + i * .35}s` }} /></g>)}
    {['Claude', 'Codex', 'Antigravity'].map((n, i) => <g key={n} className="ai" style={{ animationDelay: `${.75 + i * .35}s` }}><rect x={[4, 116, 216][i]} y="18" width={[96, 88, 104][i]} height="38" rx="19" fill="#B9C95A" stroke="#1C1007" strokeWidth="5" /><text x={[52, 160, 268][i]} y="43" textAnchor="middle">{n}</text></g>)}
    <image className="kapuy" href={`${base}/logo.webp`} x="104" y="84" width="112" height="112" />
  </svg>,
];

// Giliran ditandai lewat data-state, bukan className: Fx menaruh kelas .in langsung di elemen ini,
// dan perubahan className dari React akan menghapusnya.
export default function Steps({ steps }: { steps: string[][] }) {
  const box = useRef<HTMLOListElement>(null), seen = useInView(box, { margin: '-20% 0px' }), still = useStill();
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    const id = setTimeout(() => setOn((n) => (n + 1) % steps.length), 3800);
    return () => clearTimeout(id);
  }, [on, seen, still, steps.length]);
  return (
    <ol className="steps" ref={box}>
      {steps.map(([name, text], i) => (
        <li key={name} className="rise" data-state={i < on ? 'done' : seen && !still && i === on ? 'on' : undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(i); }}>
          <div className="step">
            <div className="art" aria-hidden="true">{arts[i]}</div>
            <div className="say"><i aria-hidden="true">{i + 1}</i><div><b>{name}</b><p>{text}</p></div></div>
          </div>
          {i < steps.length - 1 ? <span className="link" aria-hidden="true"><u /></span> : null}
        </li>
      ))}
    </ol>
  );
}
