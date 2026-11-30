import type { MetadataRoute } from 'next';

// ALLOW_INDEXING=true: allow all + point to the sitemap; otherwise (staging) block everything.
export default function robots(): MetadataRoute.Robots {
  if (process.env.ALLOW_INDEXING !== 'true') return { rules: { userAgent: '*', disallow: '/' } };
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dsuonline.com').replace(/\/$/, '');
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${base}/sitemap.xml` };
}
