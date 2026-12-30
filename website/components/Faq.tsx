import { base, download, repo, site, system } from '@/lib/system';
import { langTag, type Lang } from '@/lib/copy';

// Pertanyaan yang biasa diketik orang di mesin pencari. Data terstrukturnya sama dengan yang tampil.
export default function Faq({ items, lang }: { items: string[][]; lang: Lang }) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'SoftwareApplication', name: 'KapuyPanel', url: site, image: `${site}${base}/og.png`, applicationCategory: 'DeveloperApplication', operatingSystem: 'Windows 10, Windows 11', softwareVersion: system.version, downloadUrl: download, sameAs: repo, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      { '@type': 'FAQPage', inLanguage: langTag[lang], mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  return (
    <div className="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      {items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  );
}
