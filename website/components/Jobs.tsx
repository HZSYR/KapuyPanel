import type { ReactNode } from 'react';
import SpotlightCard from './reactbits/SpotlightCard';

const Card = ({ tone, title, text, children }: { tone: string; title: string; text: string; children: ReactNode }) => (
  <SpotlightCard className={`job ${tone} rise`} spotlightColor="#FFE9A8" spotlightSize={420} intensity={.35} borderGlow={0}>
    <div className="job-art" aria-hidden="true">{children}</div>
    <h3>{title}</h3><p>{text}</p>
  </SpotlightCard>
);

// Kartu pekerjaan: gambarnya memperagakan pekerjaan itu sendiri, bukan ikon hiasan.
export default function Jobs() {
  return (
    <div className="jobs">
      <Card tone="upload" title="Put a project online" text="Point at a folder and name the site. Files that would be replaced are backed up first.">
        <div className="fly"><span>index.php</span><span>style.css</span><span>promo.webp</span></div>
        <div className="server"><b>public_html</b><i /><i /><i /><u /></div>
      </Card>
      <Card tone="error" title="Find out why it broke" text="Your AI reads the error log and points to the line that failed.">
        <div className="flip"><span className="bad">500</span><span className="good">Fixed</span></div>
      </Card>
      <Card tone="mail" title="Create email addresses" text="New mailboxes and forwarders, without the menus.">
        <svg viewBox="0 0 240 150">
          <g className="env"><rect x="50" y="46" width="140" height="92" rx="12" fill="#DDA032" stroke="#1C1007" strokeWidth="5" /><g className="letter"><rect x="66" y="22" width="108" height="84" rx="7" fill="#fff" stroke="#1C1007" strokeWidth="4" /><path d="M82 44h50M82 60h76M82 76h62" stroke="#8A5712" strokeWidth="6" strokeLinecap="round" /></g><path d="M50 62 120 108 190 62V126a12 12 0 0 1-12 12H62a12 12 0 0 1-12-12Z" fill="#F6CF6B" stroke="#1C1007" strokeWidth="5" strokeLinejoin="round" /></g>
        </svg>
      </Card>
      <Card tone="cron" title="Run things at night" text="Say when, in normal words. The cron line is written for you.">
        <svg viewBox="0 0 240 150">
          <circle cx="120" cy="76" r="62" fill="#FBF0C4" stroke="#DDA032" strokeWidth="8" />
          {[...Array(12)].map((_, i) => <path key={i} d="M120 24v9" stroke="#1C1007" strokeWidth={i % 3 ? 3 : 6} strokeLinecap="round" transform={`rotate(${i * 30} 120 76)`} />)}
          <path className="hour" d="M120 76V48" stroke="#1C1007" strokeWidth="9" strokeLinecap="round" /><path className="minute" d="M120 76V34" stroke="#931028" strokeWidth="6" strokeLinecap="round" /><circle cx="120" cy="76" r="7" fill="#1C1007" />
        </svg>
      </Card>
      <Card tone="ssl" title="Keep the padlock closed" text="See when a certificate runs out, and renew it before visitors notice.">
        <svg viewBox="0 0 240 150">
          <circle cx="120" cy="76" r="64" fill="none" stroke="#1C1007" strokeWidth="10" opacity=".35" /><circle className="ring" cx="120" cy="76" r="64" fill="none" stroke="#1C1007" strokeWidth="10" strokeLinecap="round" pathLength="100" transform="rotate(-90 120 76)" />
          <path className="shackle" d="M102 74V58a18 18 0 0 1 36 0v16" fill="none" stroke="#1C1007" strokeWidth="9" /><rect x="90" y="70" width="60" height="44" rx="10" fill="#F6CF6B" stroke="#1C1007" strokeWidth="5" /><circle cx="120" cy="92" r="7" fill="#1C1007" />
        </svg>
      </Card>
      <Card tone="undo" title="Change your mind" text="Deleted files go to Trash, so you can still bring them back in cPanel.">
        <svg viewBox="0 0 240 150">
          <g className="paper"><path d="M94 10h38l18 18v44H94Z" fill="#fff" stroke="#1C1007" strokeWidth="5" strokeLinejoin="round" /><path d="M106 38h30M106 52h22" stroke="#8A5712" strokeWidth="5" strokeLinecap="round" /></g>
          <path d="M76 76h88l-9 62a8 8 0 0 1-8 7H93a8 8 0 0 1-8-7Z" fill="#DDA032" stroke="#1C1007" strokeWidth="5" strokeLinejoin="round" /><path d="M104 92l4 38M136 92l-4 38M120 92v38" stroke="#1C1007" strokeWidth="5" strokeLinecap="round" /><path d="M66 76h108" stroke="#1C1007" strokeWidth="9" strokeLinecap="round" />
        </svg>
      </Card>
      <Card tone="data" title="Set up a database" text="Database, user and access in one go. Anything that touches your data always asks you first.">
        <div className="rows">{['orders', 'customers', 'products', 'coupons'].map((x, i) => <span key={x} style={{ animationDelay: `${i * .28}s` }}><b>{x}</b><i /><i /><i /></span>)}</div>
      </Card>
    </div>
  );
}
