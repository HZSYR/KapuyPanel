'use client';
import dynamic from 'next/dynamic';
import Safe from './Safe';
import { useFull } from '@/lib/quality';

const CurvedLoop = dynamic(() => import('./reactbits/CurvedLoop'), { ssr: false });
const line = (r: string[]) => `${r.map((t) => `“${t}”`).join('   ')}   `;

// Teks yang meliuk harus dihitung ulang tiap gambar; di perangkat ringan pitanya lurus dan digeser kartu grafis saja.
export default function Prompts({ rows }: { rows: string[][] }) {
  const full = useFull();
  return (
    <div className="prompts" role="img" aria-label={rows.flat().join('; ')}>
      {rows.slice(0, 2).map((r, i) => (
        <div key={i} aria-hidden="true" className={`ribbon ${i ? 'b' : 'a'}`}>
          {full ? <Safe><CurvedLoop marqueeText={line(r)} shape="wave" curveAmount={150} speed={i ? 1.1 : 1.3} direction={i ? 'right' : 'left'} fontSize={58} fontWeight={400} letterSpacing={0} scrollBoost={1} /></Safe>
            : <p className="tape"><span>{line(r)}</span><span>{line(r)}</span></p>}
        </div>
      ))}
    </div>
  );
}
