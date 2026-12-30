'use client';
import { useEffect, useRef, useState } from 'react';
import type { Copy } from '@/lib/copy';
import { base, system } from '@/lib/system';
import { useInView, useStill } from '@/lib/hooks';

type Sim = Copy['sim'];
type View = 'ask' | 'choose' | 'check' | 'window' | 'work' | 'report';
type Step = { at: 0 | 1 | 2 | 3; view: View; text: string[]; gate?: 'open' | 'shut' };
type Answer = null | 'allow' | 'deny';
const kinds = ['read', 'change', 'change', 'blocked'] as const;
const AIS = ['Claude', 'Claude', 'Codex', 'Claude'];

// Urutan langkah tiap jenis permintaan. Yang mengubah sesuatu berhenti di jendela izin sampai dijawab.
const path = (t: Sim, kind: (typeof kinds)[number], answer: Answer): Step[] => {
  const start: Step[] = [{ at: 0, view: 'ask', text: t.ask }, { at: 1, view: 'choose', text: t.choose }], end: Step = { at: 0, view: 'report', text: t.report };
  if (kind === 'read') return [...start, { at: 2, view: 'check', text: t.checkRead, gate: 'open' }, { at: 3, view: 'work', text: t.workRead, gate: 'open' }, end];
  if (kind === 'blocked') return [...start, { at: 2, view: 'check', text: t.checkBlocked, gate: 'shut' }, end];
  return [...start, { at: 2, view: 'check', text: t.checkChange, gate: 'shut' }, { at: 2, view: 'window', text: t.window, gate: 'shut' },
    answer === 'deny' ? { at: 2, view: 'work', text: t.workDeny, gate: 'shut' } : { at: 3, view: 'work', text: t.workChange, gate: 'open' }, end];
};

const icons = [
  <svg key="you" viewBox="0 0 64 64"><path d="M10 14h44a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H30L16 58V46h-6a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6Z" fill="#F6CF6B" stroke="#1C1007" strokeWidth="4" strokeLinejoin="round" /><path d="M18 26h28M18 35h18" stroke="#1C1007" strokeWidth="4" strokeLinecap="round" /></svg>,
  <svg key="ai" viewBox="0 0 64 64"><path d="M32 4c3 16 9 23 27 28-18 5-24 12-27 28-3-16-9-23-27-28C23 27 29 20 32 4Z" fill="#FFA496" stroke="#1C1007" strokeWidth="4" strokeLinejoin="round" /></svg>,
  // eslint-disable-next-line @next/next/no-img-element
  <img key="kapuy" src={`${base}/logo.webp`} width={96} height={96} alt="" />,
  <svg key="cpanel" viewBox="0 0 64 64"><g fill="#B9C95A" stroke="#1C1007" strokeWidth="4"><rect x="6" y="8" width="52" height="21" rx="5" /><rect x="6" y="35" width="52" height="21" rx="5" /></g><path d="M30 18.5h18M30 45.5h18" stroke="#1C1007" strokeWidth="4" strokeLinecap="round" /><circle cx="17" cy="18.5" r="3.5" fill="#1C1007" /><circle cx="17" cy="45.5" r="3.5" fill="#1C1007" /></svg>,
];

export default function Flow({ t, app }: { t: Sim; app: Record<string, string> }) {
  const [scene, setScene] = useState(1), [at, setAt] = useState(0), [answer, setAnswer] = useState<Answer>(null), [playing, setPlaying] = useState(true), [left, setLeft] = useState(system.wait);
  const box = useRef<HTMLDivElement>(null), seen = useInView(box, { margin: '-25% 0px' }), still = useStill();
  const s = t.scenes[scene], kind = kinds[scene], ai = AIS[scene], steps = path(t, kind, answer), step = steps[at], waiting = step.view === 'window' && !answer, last = at === steps.length - 1;

  useEffect(() => {
    if (!playing || !seen || still || waiting || last) return;
    const id = setTimeout(() => setAt((n) => n + 1), step.view === 'work' ? 4200 : 3600);
    return () => clearTimeout(id);
  }, [playing, seen, still, waiting, last, at, scene, step.view]);
  useEffect(() => {
    if (!waiting || !seen) return;
    const id = setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000);
    return () => clearInterval(id);
  }, [waiting, seen]);

  const reply = (a: Answer) => { setAnswer(a); setAt(4); setPlaying(true); };
  useEffect(() => { if (left === 0 && waiting) { setAnswer('deny'); setAt(4); setPlaying(true); } }, [left, waiting]);
  const start = (i: number) => { setScene(i); setAt(0); setAnswer(null); setLeft(system.wait); setPlaying(true); };
  // Mundur ke sebelum jendela izin berarti pertanyaannya diulang; maju tidak bisa melompati jendela itu.
  const go = (n: number) => { if (kind === 'change' && n > 3 && !answer) n = 3; if (n <= 3) { setAnswer(null); setLeft(system.wait); } setAt(n); setPlaying(false); };

  const x = 12.5 + step.at * 25, shut = step.gate !== 'open';
  return (
    <div className="flow rise" ref={box}>
      <div className="scenes" role="group" aria-label={t.pick}>
        {t.scenes.map((v, i) => <button key={v.tab} type="button" aria-pressed={i === scene} onClick={() => start(i)}><b>{v.tab}</b><span>{t.rules[kinds[i]]}</span></button>)}
      </div>

      <div className="board">
        <div className="route" aria-hidden="true">
          <i className="tube" /><i className="fill" style={{ width: `${step.at * 25}%` }} />
          <div className={`gate ${shut ? 'shut' : 'open'}`}><i /><i /><em>{shut ? t.gateShut : t.gateOpen}</em></div>
          <i className={`packet ${step.view === 'check' && kind === 'blocked' ? 'no' : ''} ${step.view === 'work' && answer === 'deny' ? 'no' : ''}`} style={{ left: `${x}%` }} />
          {t.nodes.map(([name, role], i) => <div key={name} className={`node ${i === step.at ? 'on' : ''}`}><span>{icons[i]}</span><b>{i === 1 ? ai : name}</b><small>{role}</small></div>)}
        </div>

        <div className="now">
          <ol>
            {steps.map((v, i) => <li key={i} className={i < at ? 'past' : ''}><button type="button" aria-current={i === at ? 'step' : undefined} onClick={() => go(i)}><i>{i + 1}</i>{v.text[0]}</button></li>)}
          </ol>
          <div className="scene" aria-live="polite">
            <h3>{step.text[0]}</h3>
            <p className="tell">{step.text[1]}</p>
            <div className="show" key={`${scene}-${at}-${answer}`}>
              {step.view === 'ask' ? <p className="bubble me">{s.ask}</p> : null}
              {step.view === 'choose' ? <div className="card"><small>{t.chosen}</small><b>{s.does}</b><code>{s.fn}</code><p>{t.nothingYet}</p></div> : null}
              {step.view === 'check' ? <p className={`verdict ${kind}`}>{t.rules[kind]}</p> : null}
              {step.view === 'window' ? (
                <div className="ask-box">
                  <div className="window">
                    <div className="window-top">{app.c_title.replace('AI', ai)}</div>
                    <div className="window-body">
                      <p className={`act ${scene === 2 ? 'risky' : ''}`}>{scene === 2 ? app.c_trash : app.c_upload_over}</p><p className="muted">{t.on}</p>
                      <div className="detail">
                        {scene === 2 ? <b>public_html/old-site</b> : <><b>D:\projects\shop\dist</b><span className="muted">{app.c_to}: ~/public_html</span><strong className="lab">{app.c_over}</strong><span>index.php, style.css</span><strong className="lab">{app.c_fresh}</strong><span>promo.webp, contact.php</span></>}
                      </div>
                      <p className="fine">{scene === 2 ? app.c_undo_trash : app.c_undo_backup}</p>
                      <p className="muted">{app.c_left.replace('%s', `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`)}</p>
                      <div className="buttons"><button type="button" className="btn quiet" onClick={() => reply('deny')}>{app.c_deny}</button><span /><button type="button" className={`btn ${scene === 2 ? 'danger' : 'gold'} nudge`} onClick={() => reply('allow')}>{app.c_allow}</button></div>
                    </div>
                  </div>
                  <p className="turn">{t.yourTurn}</p>
                </div>
              ) : null}
              {step.view === 'work' && answer !== 'deny' ? <ul className="work">{s.work.map((w, i) => <li key={w} style={{ animationDelay: `${.25 + i * .7}s` }}>{w}</li>)}</ul> : null}
              {step.view === 'work' && answer === 'deny' ? <p className="stamp-in">{t.denied}</p> : null}
              {step.view === 'report' ? <><p className="bubble me">{s.ask}</p><p className="bubble ai"><b>{ai}</b>{answer === 'deny' ? s.no : s.yes}</p></> : null}
            </div>
            <div className="moves">
              <button type="button" className="btn quiet" disabled={at === 0} onClick={() => go(at - 1)}>{t.back}</button>
              {last ? <button type="button" className="btn gold" onClick={() => start(scene)}>{t.again}</button> : <button type="button" className="btn gold" disabled={waiting} onClick={() => go(at + 1)}>{t.next}</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
