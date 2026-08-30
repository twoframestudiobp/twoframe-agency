import { MetadataRoute } from 'next';
import { getAllModelSlugs } from '@/data/models';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://twoframestudiobp.github.io/twoframe-agency';
  const currentDate = new Date();

  const staticPages = [
    '',
    '/modellek',
    '/jelentkezes',
    '/ugyfeleknek',
    '/rolunk',
    '/kapcsolat',
    '/adatkezeles',
    '/aszf',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route === '/modellek' || route === '/jelentkezes' ? 0.9 : 0.8,
  }));

  const modelPages = getAllModelSlugs().map((slug) => ({
    url: `${baseUrl}/modellek/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  return [...staticPages, ...modelPages];
}
