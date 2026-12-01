import type { Metadata } from 'next';

// Public site URL: canonical links, Open Graph URLs, sitemap and robots.txt (read at build time).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dsuonline.com').replace(/\/$/, '');

const OG_IMAGE = { url: '/images/og.jpg', width: 1200, height: 630, alt: 'DSU Online' };

/** Per-page SEO: title, description, canonical URL, Open Graph and Twitter card (Next does not merge nested openGraph, so each page sets it whole). */
export function pageMeta(title: string, description: string | undefined, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'DSU Online', locale: 'en_IN', url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
