import Bar from '@/components/Bar';
import Catalog from '@/components/Catalog';
import Drips from '@/components/Drips';
import Faq from '@/components/Faq';
import Flow from '@/components/Flow';
import { CountUp, Fx, Title } from '@/components/Fx';
import { Rings, Slime, Sparks } from '@/components/Glow';
import HeroTalk from '@/components/HeroTalk';
import Jobs from '@/components/Jobs';
import Mascot from '@/components/Mascot';
import Molten from '@/components/Molten';
import Prompts from '@/components/Prompts';
import Screens from '@/components/Screens';
import Steps from '@/components/Steps';
import { copies, langName, langPath, langTag, langs, type Lang } from '@/lib/copy';
import { base, download, repo, system } from '@/lib/system';

const short: Record<Lang, string> = { en: 'EN', id: 'ID', zh: '中文' };

export default async function Home({ params }: { params: Promise<{ lang?: string[] }> }) {
  const lang = ((await params).lang?.[0] ?? 'en') as Lang, t = copies[lang], app = system.text[lang];
  const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString(langTag[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  // Catatan yang belum diterjemahkan tampil dalam bahasa Inggris.
  const [latest, ...older] = system.changelog.map((e) => { const tr = t.updates.tr[e.version]; return tr ? { ...e, title: tr[0], points: tr[1] } : e; });
  return (
    <Sparks>
      <a className="skip" href="#main">{t.skip}</a>
      <Bar>
        <a className="brand" href="#top">KapuyPanel</a>
        <a className="go" href="#how">{t.nav.how}</a><a className="go" href="#features">{t.nav.features}</a><a className="go" href="#app">{t.nav.app}</a><a className="go" href="#security">{t.nav.security}</a>
        <span className="langs" role="group" aria-label={t.language}>{langs.map((l) => <a key={l} href={base + langPath[l]} hrefLang={langTag[l]} lang={langTag[l]} aria-label={langName[l]} aria-current={l === lang ? 'page' : undefined}>{short[l]}</a>)}</span>
        <a className="get" href={download}>{t.nav.get}</a>
      </Bar>

      <header className="hero" id="top">
        <Molten />
        <div className="hero-in">
          <div className="hero-copy">
            <Title as="h1">{t.hero.title}</Title>
            <p>{t.hero.text}</p>
            <div className="cta"><a className="btn dark" href={download}>{t.hero.get}</a><a className="btn line" href={repo}>{t.hero.github}</a></div>
            <p className="small">{t.hero.small.replace('%s', system.version)}</p>
          </div>
          <div className="stage"><Mascot alt={t.mascot} /><HeroTalk asks={t.hero.asks} title={app.c_title.replace('AI', 'Claude')} allow={app.c_allow} done={t.hero.done} /></div>
        </div>
        <Drips />
      </header>

      <Fx />
      <main id="main">
        <section className="ground cocoa" id="how">
          <div className="wrap">
            <Title>{t.sim.title}</Title>
            <p className="lead rise">{t.sim.lead}</p>
            <Flow t={t.sim} app={app} />
          </div>
          <Prompts rows={t.prompts} />
          <div className="wrap" id="features">
            <Title>{t.jobs.title}</Title>
            <Jobs t={t.jobs} />
          </div>
          <Drips from="#2E1D10" to="#1C1007" shineColor="#8A5712" />
        </section>

        <section className="ground cream">
          <div className="wrap">
            <h2 className="rise big"><CountUp to={system.functions.total} /> {t.catalog.title}</h2>
            <p className="lead rise">{t.catalog.lead}</p>
            <Catalog t={t.catalog} />
          </div>
          <Drips from="#FBF0C4" to="#F0D88F" shineColor="#FFFFFF" />
        </section>

        <section className="ground cocoa" id="app">
          <div className="wrap">
            <Title>{t.app.title}</Title>
            <Screens t={t.app} />
          </div>
          <Drips from="#2E1D10" to="#1C1007" shineColor="#8A5712" />
        </section>

        <section className="ground maroon" id="security">
          <div className="wrap watch">
            <div>
              <Title>{t.watch.title}</Title>
              <p className="lead rise">{t.watch.text}</p>
              <h3 className="rise">{t.watch.trust}</h3>
              <p className="lead rise">{t.watch.trustText}</p>
            </div>
            <div className="lair"><Rings /><Mascot /></div>
          </div>
          <Drips from="#931028" to="#6B0A1C" shineColor="#FFA496" />
        </section>

        <section className="ground gold" id="start">
          <div className="wrap">
            <Title>{t.start.title}</Title>
            <Steps steps={t.start.steps} />
          </div>
          <Drips />
        </section>

        <section className="ground cocoa" id="updates">
          <div className="wrap">
            <Title>{t.updates.title}</Title>
            <div className="updates rise">
              <article className="latest"><p className="when">{latest.version}, {day(latest.date)}</p><h3>{latest.title}</h3><ul>{latest.points.map((p) => <li key={p}>{p}</li>)}</ul></article>
              <div>{older.slice(0, 8).map((e) => <details key={e.version}><summary><span>{e.version}</span>{e.title}</summary><ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul></details>)}</div>
            </div>
          </div>
        </section>

        <section className="ground cocoa ask-first" id="faq">
          <div className="wrap">
            <Title>{t.faq.title}</Title>
            <Faq items={t.faq.items} lang={lang} />
          </div>
        </section>
      </main>

      <footer className="end">
        <div className="wrap ready">
          <Title>{t.end.title}</Title>
          <a className="btn gold huge rise" href={download}>{t.hero.get}</a>
        </div>
        <div className="pool"><Slime /><p className="wordmark" aria-hidden="true">KapuyPanel</p></div>
        <div className="wrap legal">
          <p>{t.end.legal}</p>
          <p>{t.end.by} <a href="https://reactbits.dev">React Bits</a>. <a href={repo}>GitHub</a></p>
        </div>
      </footer>
    </Sparks>
  );
}
