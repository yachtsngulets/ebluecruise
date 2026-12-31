import { readConsent } from "@/lib/consent";

/**
 * Which pages led to an enquiry. Kept in memory only (no cookie, no localStorage), so it needs no consent
 * and is gone when the tab closes or the page is fully reloaded.
 */
type Trail = { landing: string; ref: string; pages: string[] };

let trail: Trail | null = null;

function firstVisit(path: string): Trail {
  let ref = "";
  let from = "";
  try {
    ref = new URLSearchParams(window.location.search).get("utm_source") ?? "";
    if (document.referrer) {
      const u = new URL(document.referrer);
      if (u.origin === window.location.origin) from = u.pathname;
      else if (!ref) ref = u.hostname.replace(/^www\./, "");
    }
  } catch {}
  // After a reload or a link opened in a new tab, the page before this one is all we still know.
  return { landing: from ? "" : path, ref, pages: from && from !== path ? [from, path] : [path] };
}

export function visit(path: string) {
  if (!trail) trail = firstVisit(path);
  else if (trail.pages.at(-1) !== path) trail.pages = [...trail.pages.slice(-9), path];
}

/** The page before `path`, the first page of the visit and where the visitor came from. */
export function trailFor(path: string) {
  visit(path);
  return { from: trail!.pages.findLast((p) => p !== path) ?? "", landing: trail!.landing, ref: trail!.ref };
}

/** Counts a tap on a WhatsApp button. sendBeacon still goes out while WhatsApp opens. */
export function countWhatsApp() {
  try {
    const page = window.location.pathname;
    navigator.sendBeacon("/api/wa-click", JSON.stringify({ page, ...trailFor(page) }));
  } catch {}
  trackEvent("whatsapp_click");
}

/** Google Analytics event. Sent only when the visitor allowed analytics cookies; never include personal details. */
export function trackEvent(name: "generate_lead" | "whatsapp_click", params: Record<string, string> = {}) {
  if (readConsent()?.analytics) window.gtag?.("event", name, params);
}
