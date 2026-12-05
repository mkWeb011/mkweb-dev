/**
 * Tags for every page, in <body> of the root layout.
 *
 *  1. Consent Mode v2 defaults (CONSENT_DEFAULTS, inlined in <head> by the
 *     root layout) — before GTM loads everything is "denied", so GA4 sets
 *     no cookies until the visitor accepts.
 *  2. Google Tag Manager (only if NEXT_PUBLIC_GTM_ID is set). GA4 is
 *     configured inside GTM, never hard-coded here.
 *  3. Cloudflare Web Analytics (only if a token is set): cookieless, so it
 *     counts visits even when analytics cookies are rejected.
 */
import Script from 'next/script';
import { siteConfig } from '@/site.config';
import { ConsentBanner } from './ConsentBanner';
import { PageSignals } from './PageSignals';

/** Inline in <head> (app/layout.tsx) so it runs before any tag. */
export const CONSENT_DEFAULTS = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('mk-consent')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}`;

export function Analytics() {
  const { gtmId, cfBeaconToken } = siteConfig;
  return (
    <>
      {gtmId && (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}
      {cfBeaconToken && (
        <Script
          id="cf-beacon"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
        />
      )}
      {gtmId && <ConsentBanner />}
      <PageSignals />
    </>
  );
}
