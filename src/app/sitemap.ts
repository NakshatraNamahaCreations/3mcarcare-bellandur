import type { MetadataRoute } from 'next';
import { posts } from '@/data/blog';
import { services } from '@/data/services';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

// Match the canonical URLs: the static export serves every page with a trailing slash.
const slash = process.env.NEXT_PUBLIC_STATIC_EXPORT ? '/' : '';
const url = (path: string) => (path ? `${site.url}${path}${slash}` : `${site.url}/`);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/services', '/blog', '/contact'].map((p) => ({
    url: url(p),
    changeFrequency: 'monthly' as const,
    priority: p === '' ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...services.map((s) => ({ url: url(`/services/${s.slug}`), changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...posts.map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: p.date, priority: 0.6 })),
  ];
}
