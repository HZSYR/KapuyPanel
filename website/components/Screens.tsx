'use client';
import ScrollStack, { ScrollStackItem } from './reactbits/ScrollStack';
import { base } from '@/lib/system';

const views = [
  { id: 'files', name: 'Files', text: 'Browse and upload yourself. You don’t need an AI for everything.' },
  { id: 'health', name: 'Health check', text: 'SSL, PHP version, disk, error log, email records and backups on one page.' },
  { id: 'accounts', name: 'Accounts', text: 'Log in once per hosting account. Every domain on it is added for you.' },
  { id: 'security', name: 'Security', text: 'See what the last scan found, with the exact file, and hand it to your AI in one click.' },
];

export default function Screens() {
  return (
    <ScrollStack useWindowScroll smoothScroll={false} stackPosition="13%" itemDistance={110} itemStackDistance={18} itemScale={.04} dimAmount={.3} rotationAmount={1.2} holdDistance={120} className="screens">
      {views.map((v) => (
        <ScrollStackItem key={v.id} itemClassName={`screen ${v.id}`}>
          <div><h3>{v.name}</h3><p>{v.text}</p></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/shots/${v.id}.webp`} width={1080} height={720} loading="lazy" alt={`KapuyPanel ${v.name} page with sample data`} />
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}
