'use client';

/**
 * Tags for every page (root layout).
 *
 *  1. Consent Mode v2 defaults are inlined in <head> (CONSENT_DEFAULTS).
 *  2. "Basic" consent mode (research section 53): Google Tag Manager — and
 *     through it GA4 — is NOT loaded at all until the visitor clicks
 *     "Accept analytics". No Google request before consent.
 *  3. Microsoft Clarity (optional, NEXT_PUBLIC_CLARITY_ID): also only after consent.
 *  4. Cloudflare Web Analytics (if a token is set): cookieless, loads always.
 *
 * Events pushed to dataLayer before GTM loads are queued; GTM processes
 * them in order when it starts.
 */
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { tracking } from '@/site.config';
import { CONSENT_EVENT, ConsentBanner, readChoice } from './ConsentBanner';
import { PageSignals } from './PageSignals';

export function Analytics() {
  const { gtmId, cfBeaconToken, clarityId } = tracking;
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    // localStorage exists only in the browser, after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGranted(readChoice() === 'granted');
    const onChoice = (e: Event) => setGranted((e as CustomEvent<string>).detail === 'granted');
    window.addEventListener(CONSENT_EVENT, onChoice);
    return () => window.removeEventListener(CONSENT_EVENT, onChoice);
  }, []);

  return (
    <>
      {gtmId && granted && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      {clarityId && granted && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
        </Script>
      )}
      {cfBeaconToken && (
        <Script
          id="cf-beacon"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
        />
      )}
      {(gtmId || clarityId) && <ConsentBanner />}
      <PageSignals />
    </>
  );
}
