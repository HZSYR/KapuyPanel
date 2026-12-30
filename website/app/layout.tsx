import type { Metadata, Viewport } from 'next';
import { Lilita_One, Rubik } from 'next/font/google';
import { base, list, site, system } from '@/lib/system';
import './globals.css';

const display = Lilita_One({ weight: '400', subsets: ['latin'], variable: '--display' });
const body = Rubik({ subsets: ['latin'], variable: '--body' });
const title = 'KapuyPanel: manage cPanel with Claude, Codex and Antigravity';
const description = `Free Windows app and cPanel MCP server. Run your hosting from ${list(system.ai)} in plain words: files, email, DNS, databases, SSL. Nothing changes until you click Allow.`;

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  keywords: ['cPanel MCP server', 'cPanel AI', 'manage cPanel with Claude', 'Claude Code cPanel', 'Codex cPanel', 'Antigravity cPanel', 'web hosting AI', 'cPanel Windows app'],
  alternates: { canonical: '/', languages: { en: '/', id: '/id/' } },
  openGraph: { title, description, url: '/', siteName: 'KapuyPanel', type: 'website', images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: 'KapuyPanel: tell your hosting what to do' }] },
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
