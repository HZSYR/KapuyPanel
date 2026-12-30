'use client';
import CurvedLoop from './reactbits/CurvedLoop';

const line = (r: string[]) => `${r.map((t) => `“${t}”`).join('   ')}   `;

export default function Prompts({ rows }: { rows: string[][] }) {
  return (
    <div className="prompts" role="img" aria-label={rows.flat().join('; ')}>
      <div aria-hidden="true" className="ribbon a"><CurvedLoop marqueeText={line(rows[0])} shape="wave" curveAmount={150} speed={1.3} fontSize={58} fontWeight={400} letterSpacing={0} scrollBoost={1} /></div>
      <div aria-hidden="true" className="ribbon b"><CurvedLoop marqueeText={line(rows[1])} shape="wave" curveAmount={150} speed={1.1} direction="right" fontSize={58} fontWeight={400} letterSpacing={0} scrollBoost={1} /></div>
    </div>
  );
}
