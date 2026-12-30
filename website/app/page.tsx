import Approval from '@/components/Approval';
import Catalog from '@/components/Catalog';
import Drips from '@/components/Drips';
import Faq from '@/components/Faq';
import { CountUp, Fx, Title } from '@/components/Fx';
import { Rings, Slime, Sparks } from '@/components/Glow';
import HeroTalk from '@/components/HeroTalk';
import Jobs from '@/components/Jobs';
import Mascot from '@/components/Mascot';
import Molten from '@/components/Molten';
import Prompts from '@/components/Prompts';
import Screens from '@/components/Screens';
import Steps from '@/components/Steps';
import { base, download, list, repo, system } from '@/lib/system';

const steps = [
  ['Download and open', 'Unzip and open KapuyPanel.exe. Keep both files in the same folder. Nothing else to install.'],
  ['Log in to cPanel', 'Use the same username and password as in your browser. An API token works too.'],
  ['Connect your AI', 'Click Connect every AI, then reopen your editor and ask for something.'],
];
const faq = [
  ['Can Claude manage my cPanel?', 'Yes. KapuyPanel runs a cPanel MCP server on your PC and connects it to Claude, Codex and Antigravity. You ask in plain words, and it uses your own cPanel account.'],
  ['Does it work with shared hosting?', 'Yes, if you can log in to cPanel. Which functions work depends on what your hosting plan allows.'],
  ['Can the AI change things without asking me?', 'Reading runs right away. Anything that changes your hosting opens a window on your screen and waits for your click. You can also allow edits for 15 minutes.'],
  ['Is KapuyPanel free?', 'Yes, it is free to download and use. You bring your own AI tool.'],
  ['What do I need to run it?', 'Windows 10 or 11 and a cPanel account. There is nothing else to install.'],
];
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export default function Home() {
  const [latest, ...older] = system.changelog;
  return (
    <Sparks>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="bar" aria-label="Main">
        <a className="brand" href="#top">KapuyPanel</a>
        <a href="#features">Features</a><a href="#app">The app</a><a href="#security">Security</a><a href="#updates">Updates</a>
        <a className="get" href={download}>Download</a>
      </nav>

      <header className="hero" id="top">
        <Molten />
        <div className="hero-in">
          <div className="hero-copy">
            <h1>{'Tell your hosting what to do.'.split(' ').map((w, i) => <span key={w} style={{ animationDelay: `${.08 + i * .07}s` }}>{w} </span>)}</h1>
            <p>KapuyPanel connects {list(system.ai)} to your cPanel. Ask in plain words, look at what will change, and click Allow.</p>
            <div className="cta"><a className="btn dark" href={download}>Download for Windows</a><a className="btn line" href={repo}>View on GitHub</a></div>
            <p className="small">Free. Version {system.version}. The app speaks English, Indonesian and Chinese.</p>
          </div>
          <div className="stage"><Mascot alt="The KapuyPanel mascot, a grinning ball of golden slime" /><HeroTalk /></div>
        </div>
        <Drips />
      </header>

      <Fx />
      <main id="main">
        <section className="ground cocoa" id="features">
          <div className="wrap">
            <Title>Nothing changes until you click Allow</Title>
            <p className="lead rise">Your AI prepares the work. The final yes happens in a window on your screen, where it can’t answer for you. Try it here.</p>
            <Approval />
          </div>
          <Prompts />
          <div className="wrap">
            <Title>Ask once. The boring part is done.</Title>
            <Jobs />
          </div>
          <Drips from="#2E1D10" to="#1C1007" shineColor="#8A5712" />
        </section>

        <section className="ground cream">
          <div className="wrap">
            <h2 className="rise big"><CountUp to={system.functions.total} /> cPanel functions, one request away</h2>
            <p className="lead rise">This is the same list your AI searches. What works for you depends on your hosting plan.</p>
            <Catalog />
          </div>
          <Drips from="#FBF0C4" to="#F0D88F" shineColor="#FFFFFF" />
        </section>

        <section className="ground cocoa" id="app">
          <div className="wrap">
            <Title>It’s also a good app without the AI</Title>
            <Screens />
          </div>
          <Drips from="#2E1D10" to="#1C1007" shineColor="#8A5712" />
        </section>

        <section className="ground maroon" id="security">
          <div className="wrap watch">
            <div>
              <Title>It watches for malware, so you don’t have to</Title>
              <p className="lead rise">When your AI opens, KapuyPanel checks your hosting, up to once a day, and speaks up if something looks wrong. It only reads. Your files stay as they are.</p>
              <h3 className="rise">Security you can trust</h3>
              <p className="lead rise">Your cPanel details stay protected and private, so you can connect your AI with peace of mind.</p>
            </div>
            <div className="lair"><Rings /><Mascot /></div>
          </div>
          <Drips from="#931028" to="#6B0A1C" shineColor="#FFA496" />
        </section>

        <section className="ground gold" id="start">
          <div className="wrap">
            <Title>Running in three steps</Title>
            <Steps steps={steps} />
          </div>
          <Drips />
        </section>

        <section className="ground cocoa" id="updates">
          <div className="wrap">
            <Title>What’s new</Title>
            <div className="updates rise">
              <article className="latest"><p className="when">{latest.version}, {day(latest.date)}</p><h3>{latest.title}</h3><ul>{latest.points.map((p) => <li key={p}>{p}</li>)}</ul></article>
              <div>{older.slice(0, 8).map((e) => <details key={e.version}><summary><span>{e.version}</span>{e.title}</summary><ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul></details>)}</div>
            </div>
          </div>
        </section>

        <section className="ground cocoa ask-first" id="faq">
          <div className="wrap">
            <Title>Good questions</Title>
            <Faq items={faq} lang="en" />
          </div>
        </section>
      </main>

      <footer className="end">
        <div className="wrap ready">
          <Title>Your hosting is listening</Title>
          <a className="btn gold huge rise" href={download}>Download for Windows</a>
        </div>
        <div className="pool"><Slime /><p className="wordmark" aria-hidden="true">KapuyPanel</p></div>
        <div className="wrap legal">
          <p>KapuyPanel is an independent project and is not affiliated with cPanel, L.L.C.</p>
          <p>Animations by <a href="https://reactbits.dev">React Bits</a>. <a href={repo}>GitHub</a>, <a href={`${base}/id/`} hrefLang="id" lang="id">Bahasa Indonesia</a></p>
        </div>
      </footer>
    </Sparks>
  );
}
