'use client';
import ScrollStack, { ScrollStackItem } from './reactbits/ScrollStack';
import type { Copy } from '@/lib/copy';
import { base } from '@/lib/system';

const ids = ['files', 'health', 'accounts', 'security'] as const;

export default function Screens({ t }: { t: Copy['app'] }) {
  return (
    <ScrollStack useWindowScroll smoothScroll={false} stackPosition="13%" itemDistance={110} itemStackDistance={18} itemScale={.04} dimAmount={.3} rotationAmount={1.2} holdDistance={120} className="screens">
      {ids.map((id) => (
        <ScrollStackItem key={id} itemClassName={`screen ${id}`}>
          <div><h3>{t[id][0]}</h3><p>{t[id][1]}</p></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/shots/${id}.webp`} width={1080} height={720} loading="lazy" alt={t.alt.replace('%s', t[id][0])} />
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}
