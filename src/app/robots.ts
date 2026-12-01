import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// ALLOW_INDEXING=true: allow all + point to the sitemap; otherwise (staging) block everything.
export default function robots(): MetadataRoute.Robots {
  if (process.env.ALLOW_INDEXING !== 'true') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
