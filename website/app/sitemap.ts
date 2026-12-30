import type { MetadataRoute } from 'next';
import { langPath, langTag, langs } from '@/lib/copy';
import { site, system } from '@/lib/system';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(langs.map((l) => [langTag[l], site + langPath[l]])), lastModified = system.changelog[0].date;
  return Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } }));
}
