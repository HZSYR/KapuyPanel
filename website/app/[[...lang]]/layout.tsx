import type { Metadata, Viewport } from 'next';
import { Lilita_One, Rubik, ZCOOL_KuaiLe } from 'next/font/google';
import { copies, langPath, langTag, langs, type Lang } from '@/lib/copy';
import { base, site } from '@/lib/system';
import '../globals.css';

const display = Lilita_One({ weight: '400', subsets: ['latin'], variable: '--latin' });
const body = Rubik({ subsets: ['latin'], variable: '--body' });
const hanzi = ZCOOL_KuaiLe({ weight: '400', subsets: ['latin'], variable: '--hanzi', preload: false });

type Props = { children: React.ReactNode; params: Promise<{ lang?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.map((l) => ({ lang: l === 'en' ? [] : [l] }));
const pick = async (params: Props['params']) => ((await params).lang?.[0] ?? 'en') as Lang;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pick(params), t = copies[lang];
  return {
    metadataBase: new URL(site), title: t.metaTitle, description: t.metaText, keywords: t.keywords,
    alternates: { canonical: langPath[lang], languages: { ...Object.fromEntries(langs.map((l) => [langTag[l], langPath[l]])), 'x-default': '/' } },
    openGraph: { title: t.metaTitle, description: t.metaText, url: langPath[lang], siteName: 'KapuyPanel', locale: { en: 'en_US', id: 'id_ID', zh: 'zh_CN' }[lang], type: 'website', images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: 'KapuyPanel' }] },
    twitter: { card: 'summary_large_image' },
  };
}
export const viewport: Viewport = { themeColor: '#DDA032' };

export default async function Layout({ children, params }: Props) {
  const lang = await pick(params);
  return (
    <html lang={langTag[lang]} className={`${display.variable} ${body.variable} ${lang === 'zh' ? hanzi.variable : ''}`}>
      <body>
        <noscript><style>{'.title span,.rise{opacity:1!important;transform:none!important}'}</style></noscript>
        {children}
      </body>
    </html>
  );
}
