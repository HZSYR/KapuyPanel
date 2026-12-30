'use client';
import CurvedLoop from './reactbits/CurvedLoop';

const rows = [
  ['Upload this project to my site', 'Why does my site show error 500?', 'Create a database for the shop', 'Is there malware on my hosting?'],
  ['Renew the SSL certificate', 'Add a cron job for 2 a.m.', 'Make an email address for support', 'Analyze my domain, change nothing yet'],
];
const line = (r: string[]) => `${r.map((t) => `“${t}”`).join('   ')}   `;

export default function Prompts() {
  return (
    <div className="prompts" role="img" aria-label={`Things you can ask: ${rows.flat().join('; ')}`}>
      <div aria-hidden="true" className="ribbon a"><CurvedLoop marqueeText={line(rows[0])} shape="wave" curveAmount={150} speed={1.3} fontSize={58} fontWeight={400} letterSpacing={0} scrollBoost={1} /></div>
      <div aria-hidden="true" className="ribbon b"><CurvedLoop marqueeText={line(rows[1])} shape="wave" curveAmount={150} speed={1.1} direction="right" fontSize={58} fontWeight={400} letterSpacing={0} scrollBoost={1} /></div>
    </div>
  );
}
