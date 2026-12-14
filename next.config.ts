import type { NextConfig } from "next";
import path from "node:path";

// ALLOW_INDEXING=true (production .env) lets search engines index the site; unset = staging, noindex everywhere.
const indexing = process.env.ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // inlineCss was on: it put ~500 KB of CSS (every page's, twice) into each HTML response; plain cacheable CSS files load faster
  images: {
    deviceSizes: [640, 828, 1080, 1280, 1440, 1600, 1920],
    formats: ['image/webp'], // avif encoding is too slow on the server (WASM image encoder) and made images time out
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/icons/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/content/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          ...(indexing ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" }]),
        ],
      },
    ];
  },
  turbopack: {
    resolveAlias: {
      '../build/polyfills/polyfill-module': './src/empty.js',
      'next/dist/build/polyfills/polyfill-module': './src/empty.js',
    },
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '../build/polyfills/polyfill-module': path.resolve(process.cwd(), 'src/empty.js'),
        'next/dist/build/polyfills/polyfill-module': path.resolve(process.cwd(), 'src/empty.js'),
      };
    }
    return config;
  },
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "src/styles")],
  },
};

export default nextConfig;
