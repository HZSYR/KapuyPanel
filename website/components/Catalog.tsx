'use client';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { base, number, system } from '@/lib/system';
import type { Copy } from '@/lib/copy';
import { CountUp } from '@/components/Fx';
import { useInView } from '@/lib/hooks';

type Row = [fn: string, title: string, kind: 'read' | 'write' | 'secret' | 'blocked', group: string];
const tries = ['email forwarder', 'cron', 'php version', 'dns zone', 'backup', 'redirect'];

export default function Catalog({ t }: { t: Copy['catalog'] }) {
  const [rows, setRows] = useState<Row[]>([]), [failed, setFailed] = useState(false), [q, setQ] = useState('email forwarder');
  const box = useRef<HTMLDivElement>(null), seen = useInView(box, { once: true, margin: '600px' }), query = useDeferredValue(q);
  useEffect(() => {
    if (!seen) return;
    fetch(`${base}/functions.json`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then(setRows, () => setFailed(true));
  }, [seen]);
  const hits = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return rows.map((r) => { const title = r[1].toLowerCase(), all = `${title} ${r[0]} ${r[3]}`.toLowerCase().replace(/_/g, ' '); return { r, score: words.every((w) => all.includes(w)) ? words.filter((w) => title.includes(w)).length + 1 : 0 }; })
      .filter((x) => x.score).sort((a, b) => b.score - a.score).map((x) => x.r);
  }, [rows, query]);
  return (
    <div className="catalog rise" ref={box}>
      <div className="search">
        <label htmlFor="fn">{t.label}</label>
        <input id="fn" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.hint} autoComplete="off" spellCheck={false} />
        <div className="tries">{tries.map((x) => <button type="button" key={x} aria-pressed={x === q} onClick={() => setQ(x)}>{x}</button>)}</div>
        <dl className="rules">
          <div><dt><CountUp to={system.functions.read} /></dt><dd>{t.rules[0]}</dd></div>
          <div><dt><CountUp to={system.functions.write} /></dt><dd>{t.rules[1]}</dd></div>
          <div><dt><CountUp to={system.functions.secret} /></dt><dd>{t.rules[2]}</dd></div>
          <div><dt><CountUp to={system.functions.blocked} /></dt><dd>{t.rules[3]}</dd></div>
        </dl>
      </div>
      <div className="hits">
        <p className="muted" aria-live="polite">{failed ? t.failed : rows.length ? t.count.replace('%a', number(hits.length)).replace('%b', number(rows.length)) : t.loading}</p>
        <ul>
          {hits.slice(0, 7).map((r) => <li key={r[0] + r[3]}><span><b lang="en">{r[1]}</b><code>{r[0]}</code></span><em className={r[2]}>{t.kinds[r[2]]}</em></li>)}
          {rows.length && !hits.length ? <li className="none"><span><b>{t.none.replace('%s', query)}</b>{t.noneHint}</span></li> : null}
        </ul>
      </div>
    </div>
  );
}
