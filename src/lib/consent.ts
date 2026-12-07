/**
 * Cookie consent: stored choice + Google Consent Mode v2.
 *
 * Nothing but strictly necessary storage runs until the visitor says yes.
 * Analytics (GA4) is only loaded after "analytics" consent, and only when NEXT_PUBLIC_GA_ID is set.
 */

export const CONSENT_KEY = "ebc_consent";
/** Bump to ask everyone again (for example when a new cookie category is added). */
export const CONSENT_VERSION = 1;
/** Ask again after 12 months, as most EU regulators recommend. */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
/** Fired on window to reopen the preferences panel (footer "Cookie settings" link). */
export const OPEN_CONSENT_EVENT = "ebc:open-cookie-settings";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

export type ConsentChoice = { v: number; ts: number; analytics: boolean; marketing: boolean };

export function readConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as ConsentChoice;
    if (c.v !== CONSENT_VERSION || Date.now() - c.ts > CONSENT_MAX_AGE_MS) return null;
    return c;
  } catch {
    return null;
  }
}

export function consentModeState(c: Pick<ConsentChoice, "analytics" | "marketing">) {
  const a = c.analytics ? "granted" : "denied";
  const m = c.marketing ? "granted" : "denied";
  return { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m } as const;
}

/**
 * Runs inline in <head> before anything else: sets Consent Mode v2 defaults to "denied"
 * and, for returning visitors, applies their saved choice right away.
 */
export const consentBootstrapScript = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');
if(c&&c.v===${CONSENT_VERSION}&&Date.now()-c.ts<${CONSENT_MAX_AGE_MS}){var a=c.analytics?'granted':'denied',m=c.marketing?'granted':'denied';
gtag('consent','update',{analytics_storage:a,ad_storage:m,ad_user_data:m,ad_personalization:m});}}catch(e){}
`.replace(/\n/g, "");
