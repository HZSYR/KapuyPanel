'use client';
import { useEffect, useRef, useState } from 'react';
import { system, type ActionKey } from '@/lib/system';
import { useInView } from '@/lib/hooks';

const t = system.text as Record<string, string>;
type Scene = { ask: string; ai: string; act: ActionKey; items: string[]; to?: string; old?: string[]; fresh?: string[]; undo: string; trust?: boolean; yes: string };
const scenes: Scene[] = [
  { ask: 'Upload this project to example.com', ai: 'Claude', act: 'upload_over', items: ['D:\\projects\\shop\\dist'], to: '~/public_html', old: ['index.php', 'style.css'], fresh: ['promo.webp', 'contact.php'], undo: 'c_undo_backup', trust: true, yes: 'Done. 4 files uploaded, and the old versions are zipped in cpanel-ai-backups.' },
  { ask: 'Delete the old site folder', ai: 'Codex', act: 'trash', items: ['public_html/old-site'], undo: 'c_undo_trash', yes: 'Done. The folder is in Trash, so you can still restore it in cPanel.' },
  { ask: 'Clear the spam comments', ai: 'Antigravity', act: 'sql', items: ['alex_wp'], fresh: ["DELETE FROM wp_comments", "WHERE comment_approved = 'spam';"], undo: 'c_undo_none', yes: 'Done. 212 spam comments were removed.' },
];
const label = (s: string, key: string) => <strong className="lab">{t[key] || s}</strong>;

export default function Approval() {
  const [scene, setScene] = useState(0), [answer, setAnswer] = useState<null | 'allow' | 'trust' | 'deny' | 'timeout'>(null), [left, setLeft] = useState(system.wait);
  const box = useRef<HTMLDivElement>(null), seen = useInView(box, { margin: '-20% 0px' });
  const s = scenes[scene], action = system.actions[s.act], risky = action.danger || s.undo === 'c_undo_none';

  useEffect(() => {
    if (!seen || answer) return;
    const id = setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000);
    return () => clearInterval(id);
  }, [seen, answer]);
  const status = answer || (left === 0 ? 'timeout' : null);
  const pick = (i: number) => { setScene(i); setAnswer(null); setLeft(system.wait); };

  return (
    <div className="demo rise" ref={box}>
      <div className="chat">
        <div className="picks" role="group" aria-label="Pick a request to try">
          {scenes.map((x, i) => <button key={x.ask} type="button" aria-pressed={i === scene} onClick={() => pick(i)}>{x.ask}</button>)}
        </div>
        <div className="talk" aria-live="polite">
          <p className="me">{s.ask}</p>
          <p className="ai"><b>{s.ai}</b>{status ? null : 'I’m ready. KapuyPanel is asking you to confirm.'}
            {status === 'allow' || status === 'trust' ? s.yes : null}
            {status === 'trust' ? ` I can keep editing this account for ${system.trust} minutes without asking.` : null}
            {status === 'deny' ? 'You said no, so nothing was changed. What would you like instead?' : null}
            {status === 'timeout' ? 'Nobody answered, so nothing was changed.' : null}
          </p>
          {status ? <button type="button" className="again" onClick={() => pick(scene)}>Ask me again</button> : null}
        </div>
      </div>
      <div className="stagebox">
      {status ? <p className={`stamp ${status === 'allow' || status === 'trust' ? 'yes' : 'no'}`} aria-hidden="true">{status === 'allow' || status === 'trust' ? 'Allowed' : 'Denied'}</p> : null}
      <div className={`window ${status ? 'closed' : ''}`} key={scene} inert={Boolean(status)}>
        <div className="window-top"><span>{t.c_title.replace('AI', s.ai)}</span></div>
        <div className="window-body">
          <p className={`act ${risky ? 'risky' : ''}`}>{action.label}</p>
          <p className="muted">on example.com</p>
          <div className="detail">
            {s.items.map((x) => <b key={x}>{x}</b>)}
            {s.to ? <span className="muted">{t.c_to}: {s.to}</span> : null}
            {s.old ? <>{label('Replaced', 'c_over')}{s.old.map((x) => <span key={x}>{x}</span>)}</> : null}
            {s.fresh ? <>{label('Details', s.act === 'sql' ? 'c_detail' : 'c_fresh')}{s.fresh.map((x) => <span key={x}>{x}</span>)}</> : null}
          </div>
          <p className={s.undo === 'c_undo_none' ? 'warn' : 'fine'}>{t[s.undo]}</p>
          <p className="muted">{t.c_left.replace('%s', `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`)}</p>
          <div className="buttons">
            <button type="button" className="btn quiet" onClick={() => setAnswer('deny')}>{t.c_deny}</button>
            <span />
            {s.trust ? <button type="button" className="btn quiet" onClick={() => setAnswer('trust')}>{t.c_trust}</button> : null}
            <button type="button" className={`btn ${risky ? 'danger' : 'gold'}`} onClick={() => setAnswer('allow')}>{t.c_allow}</button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
