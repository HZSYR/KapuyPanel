import type { Metadata, Viewport } from 'next';
import { Lilita_One, Rubik } from 'next/font/google';
import { base, list, system } from '@/lib/system';
import './globals.css';

const display = Lilita_One({ weight: '400', subsets: ['latin'], variable: '--display' });
const body = Rubik({ subsets: ['latin'], variable: '--body' });
const description = `Run your cPanel hosting from ${list(system.ai)} in plain words. Nothing changes until you click Allow.`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://kapuypanel.vercel.app'),
  title: 'KapuyPanel: tell your hosting what to do',
  description,
  openGraph: { title: 'KapuyPanel', description, type: 'website', images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: 'The KapuyPanel mascot, a grinning ball of golden slime' }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#DDA032' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript><style>{'.title span,.rise{opacity:1!important;transform:none!important}'}</style></noscript>
        {children}
      </body>
    </html>
  );
}
