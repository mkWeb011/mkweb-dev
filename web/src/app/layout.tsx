import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { brand, tracking } from '@/site.config';
import { Analytics } from '@/components/analytics/Analytics';
import { CONSENT_DEFAULTS } from '@/lib/consent';
import { HOME_TITLE, TITLE_TEMPLATE } from '@/lib/seo';
import { getSiteSettings } from '@/lib/settings-server';
import { getAllPosts } from '@/sanity/api';
import { SettingsProvider } from '@/components/providers/SettingsProvider';
import { PageTransition } from '@/components/motion/PageTransition';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SocialRail } from '@/components/layout/SocialRail';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import '@/styles/tokens.css';
import './globals.css';

/*
 * next/font downloads the fonts at BUILD time and serves them from our own
 * domain: no request to Google from the visitor's browser (faster, GDPR-
 * friendly) and no layout shift (size-adjusted fallback fonts).
 * `variable` exposes each font as a CSS custom property.
 */
const sans = Inter_Tight({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono', display: 'swap' });

/** Defaults for every page; each page sets its own title, description and canonical (lib/seo.ts). */
export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: HOME_TITLE, template: TITLE_TEMPLATE },
  description:
    'Senior WordPress, WooCommerce and headless engineering for agencies and growing businesses: builds, migrations and the pipeline behind them. White-label when you need it.',
  openGraph: { type: 'website', siteName: brand.name, images: [{ url: '/og-default.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  // v1.8.2: brand mark (public/favicon.*, public/brand/). SVG first for modern browsers, ICO as fallback.
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
  robots: tracking.allowIndexing ? { index: true, follow: true } : { index: false, follow: true },
  // Search Console / Bing meta verification — only when the env values are set.
  ...(tracking.googleVerification || tracking.bingVerification
    ? {
        verification: {
          ...(tracking.googleVerification ? { google: tracking.googleVerification } : {}),
          ...(tracking.bingVerification ? { other: { 'msvalidate.01': tracking.bingVerification } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: '#131313',
  colorScheme: 'dark',
};

/*
 * Runs before first paint. Hides the hero text only while motion libraries
 * boot (removed by SiteMotion, or after 4 s as a safety net). Without it
 * the text would flash visible → hidden → animated in.
 */
/*
 * Brand intro (research A-19): "mkweb-dev" types out over the already-painted
 * home page, then fades — 800 ms in total, CSS only (globals.css, .intro).
 * Shown only when the visit STARTS on the home page, once per session, never
 * with reduced motion. Any click, key, wheel or touch dismisses it. If this
 * script fails, the class is never added and the overlay never appears.
 */
const introScript = `(function(d){try{if(location.pathname!=='/'||matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('mk-intro'))return;sessionStorage.setItem('mk-intro','1');d.classList.add('intro-on');var off=function(){d.classList.remove('intro-on');['pointerdown','keydown','wheel','touchstart'].forEach(function(e){removeEventListener(e,off)})};['pointerdown','keydown','wheel','touchstart'].forEach(function(e){addEventListener(e,off,{passive:true})});setTimeout(off,850)}catch(e){}})(document.documentElement)`;

const motionGuard = `(function(d){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion-pending');setTimeout(function(){d.classList.remove('motion-pending')},4000)}}catch(e){}})(document.documentElement)`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [settings, posts] = await Promise.all([getSiteSettings(), getAllPosts()]);
  // Audit fix (v1.8.2): /writing/ is linked from the menu and footer only once it has an article.
  const hasWriting = posts.length > 0;
  return (
    // suppressHydrationWarning: the inline script adds a class to <html>
    // before React hydrates — expected, so we silence that one warning.
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGuard }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        {/* Consent Mode v2 defaults: must run before any Google tag. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS }} />
      </head>
      <body>
        <SettingsProvider value={settings}>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <div className="intro" aria-hidden="true">
            <span className="intro-word">mkweb-dev</span>
          </div>
          <SmoothScroll>
            <Header hasWriting={hasWriting} />
            <main id="main">{children}</main>
            <Footer hasWriting={hasWriting} />
          </SmoothScroll>
          <SocialRail />
          <PageTransition />
          <Analytics />
        </SettingsProvider>
      </body>
    </html>
  );
}
