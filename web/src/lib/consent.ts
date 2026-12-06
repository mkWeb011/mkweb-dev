/*
 * Consent Mode v2 defaults. Plain module (not 'use client') because the
 * server root layout inlines this string in <head>: a value exported from a
 * client module would reach the server as a reference, not as the string.
 */

/** Inline in <head> (app/layout.tsx) so it runs before any tag. */
export const CONSENT_DEFAULTS = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('mk-consent')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}`;
