import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '@/lib/seo';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Preloader } from '@/components/layout/Preloader';
import { TitleReveal } from '@/components/layout/TitleReveal';
import { NavProgress } from '@/components/layout/NavProgress';
import { FactsDrawer } from '@/components/layout/FactsDrawer';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { NewTabLinks } from '@/components/layout/NewTabLinks';
import { EnquiryProvider } from '@/components/layout/EnquiryProvider';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SideTabs } from '@/components/layout/SideTabs';
import './globals.scss';

const fontMain = Plus_Jakarta_Sans({
  variable: '--font-main',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

// Indexing follows ALLOW_INDEXING (see next.config.ts): unset = staging, noindex.
const indexing = process.env.ALLOW_INDEXING === 'true';

const HOME_TITLE = 'DSU Online | UGC-Entitled Online Programs from Dayananda Sagar University';
const HOME_DESC = 'Earn a UGC-Entitled online MBA, MCA, BBA, BCA or B.Com from Dayananda Sagar University. Learn anytime, anywhere at your own pace.';

// Home SEO lives here (canonical '/', Open Graph); every other route sets its own via pageMeta().
export const metadata: Metadata = {
  ...pageMeta(HOME_TITLE, HOME_DESC, '/'),
  metadataBase: new URL(SITE_URL),
  robots: indexing
    ? { index: true, follow: true }
    : { index: false, follow: false, noarchive: true, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  title: { default: HOME_TITLE, template: '%s | DSU Online' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontMain.variable} suppressHydrationWarning>
      <head>
        {/* lead-form widget (NoPaperForms): warm the connection and fetch its script early so the popup form appears at once; it still only runs when a form opens */}
        <link rel="preconnect" href="https://nq9rxwz9dw.in6.widgets.nopaperforms.com" />
        <link rel="preload" as="script" href="https://nq9rxwz9dw.in6.widgets.nopaperforms.com/vemwgts.js" />
        <script
          // Google Tag Manager
          dangerouslySetInnerHTML={{
            __html: "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-T6T6WRRW');",
          }}
        />
        <script
          // first-load preloader: min 1s, hide on load, failsafe 5.3s; skipped for reduced motion; absent without JS
          dangerouslySetInnerHTML={{
            __html: "(function(d){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var h=d.documentElement,t=Date.now(),f;h.classList.add('is-loading');function o(){if(f)return;f=1;h.classList.add('is-leaving');setTimeout(function(){h.classList.remove('is-loading','is-leaving')},500)}function g(){setTimeout(o,Math.max(0,1000-(Date.now()-t)))}d.readyState=='complete'?g():addEventListener('load',g);setTimeout(o,5300)})(document)",
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T6T6WRRW"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Preloader />
        <SmoothScroll />
        <NewTabLinks />
        <FactsDrawer />
        <TitleReveal />
        <NavProgress />
        <EnquiryProvider>
          <Header />
          <main data-u>{children}</main>
          <Footer />
          <SideTabs />
        </EnquiryProvider>
      </body>
    </html>
  );
}
