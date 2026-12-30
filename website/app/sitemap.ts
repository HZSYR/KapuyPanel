import type { MetadataRoute } from 'next';
import { site, system } from '@/lib/system';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${site}/`, id: `${site}/id/` }, lastModified = system.changelog[0].date;
  return Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } }));
}
