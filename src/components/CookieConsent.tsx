"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import type { AnyLang } from "@/i18n/config";
import { CONSENT_KEY, CONSENT_VERSION, GA_ID, OPEN_CONSENT_EVENT, consentModeState, readConsent, type ConsentChoice } from "@/lib/consent";

const T: Record<AnyLang, Record<string, string>> = {
  en: {
    region: "Cookie consent", title: "Your cookie choices",
    body: "We use necessary cookies to run this site. With your permission, we also use analytics and marketing cookies to understand site traffic, improve our service and measure our ads. You can change your choice at any time.",
    policy: "Cookie Policy", manage: "Manage preferences", necessary: "Necessary only", accept: "Accept all", prefs: "Cookie preferences", close: "Close",
    choose: "Choose which cookies we may use. Read more in our", save: "Save choices",
    nTitle: "Strictly necessary", nText: "Needed for the site to work, for example keeping you signed in to the charter portal and remembering this choice. Always on.",
    aTitle: "Analytics", aText: "Helps us understand how visitors use the site (Google Analytics), so we can improve it. No data is collected until you allow it.",
    mTitle: "Marketing", mText: "Lets us measure our advertising and show relevant ads on other platforms such as Google and Meta.", settings: "Cookie settings",
  },
  de: {
    region: "Cookie-Einwilligung", title: "Ihre Cookie-Auswahl",
    body: "Wir verwenden notwendige Cookies, damit diese Website funktioniert. Mit Ihrer Erlaubnis nutzen wir außerdem Analyse- und Marketing-Cookies, um die Nutzung der Website zu verstehen, unseren Service zu verbessern und unsere Werbung zu messen. Sie können Ihre Auswahl jederzeit ändern.",
    policy: "Cookie-Richtlinie (Englisch)", manage: "Einstellungen", necessary: "Nur notwendige", accept: "Alle akzeptieren", prefs: "Cookie-Einstellungen", close: "Schließen",
    choose: "Wählen Sie, welche Cookies wir verwenden dürfen. Mehr dazu in unserer", save: "Auswahl speichern",
    nTitle: "Unbedingt notwendig", nText: "Für den Betrieb der Website nötig, zum Beispiel um Sie im Charter-Portal angemeldet zu halten und diese Auswahl zu speichern. Immer aktiv.",
    aTitle: "Analyse", aText: "Hilft uns zu verstehen, wie Besucher die Website nutzen (Google Analytics), damit wir sie verbessern können. Ohne Ihre Erlaubnis werden keine Daten erhoben.",
    mTitle: "Marketing", mText: "Ermöglicht es uns, unsere Werbung zu messen und passende Anzeigen auf Plattformen wie Google und Meta zu zeigen.", settings: "Cookie-Einstellungen",
  },
  it: {
    region: "Consenso ai cookie", title: "Le tue scelte sui cookie",
    body: "Usiamo i cookie necessari per far funzionare il sito. Con il tuo permesso usiamo anche cookie di analisi e di marketing per capire il traffico del sito, migliorare il servizio e misurare i nostri annunci. Puoi cambiare scelta in qualsiasi momento.",
    policy: "Cookie Policy (in inglese)", manage: "Gestisci preferenze", necessary: "Solo necessari", accept: "Accetta tutti", prefs: "Preferenze cookie", close: "Chiudi",
    choose: "Scegli quali cookie possiamo usare. Maggiori dettagli nella nostra", save: "Salva le scelte",
    nTitle: "Strettamente necessari", nText: "Servono al funzionamento del sito, per esempio per mantenere l'accesso al portale charter e ricordare questa scelta. Sempre attivi.",
    aTitle: "Analisi", aText: "Ci aiutano a capire come i visitatori usano il sito (Google Analytics) per migliorarlo. Nessun dato viene raccolto finché non lo permetti.",
    mTitle: "Marketing", mText: "Ci permettono di misurare la nostra pubblicità e mostrare annunci pertinenti su piattaforme come Google e Meta.", settings: "Impostazioni cookie",
  },
  es: {
    region: "Consentimiento de cookies", title: "Tus preferencias de cookies",
    body: "Usamos cookies necesarias para que este sitio funcione. Con tu permiso, también usamos cookies de análisis y de marketing para entender el tráfico, mejorar nuestro servicio y medir nuestros anuncios. Puedes cambiar tu elección en cualquier momento.",
    policy: "Política de cookies (en inglés)", manage: "Configurar", necessary: "Solo necesarias", accept: "Aceptar todas", prefs: "Preferencias de cookies", close: "Cerrar",
    choose: "Elige qué cookies podemos usar. Más información en nuestra", save: "Guardar selección",
    nTitle: "Estrictamente necesarias", nText: "Necesarias para que el sitio funcione, por ejemplo para mantener tu sesión en el portal de chárter y recordar esta elección. Siempre activas.",
    aTitle: "Análisis", aText: "Nos ayudan a entender cómo se usa el sitio (Google Analytics) para mejorarlo. No se recoge ningún dato hasta que lo permitas.",
    mTitle: "Marketing", mText: "Nos permiten medir nuestra publicidad y mostrar anuncios relevantes en plataformas como Google y Meta.", settings: "Configuración de cookies",
  },
};

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

let gaLoaded = false;
function loadAnalytics() {
  if (gaLoaded || !GA_ID) return;
  gaLoaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
  window.gtag?.("js", new Date());
  window.gtag?.("config", GA_ID, { anonymize_ip: true });
}

/** Remove Google Analytics cookies when analytics consent is withdrawn. */
function clearAnalyticsCookies() {
  const host = location.hostname.replace(/^www\./, "");
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat)/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

function apply(c: Pick<ConsentChoice, "analytics" | "marketing">) {
  window.gtag?.("consent", "update", consentModeState(c));
  if (c.analytics) loadAnalytics();
  else clearAnalyticsCookies();
}

export function CookieConsent() {
  const t = T[useLang()];
  const [banner, setBanner] = useState(false);
  const [panel, setPanel] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = readConsent();
    if (saved) {
      if (saved.analytics) loadAnalytics();
    } else {
      // Defer one frame so the banner never competes with the page's first paint (LCP).
      requestAnimationFrame(() => setBanner(true));
    }
    const open = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setPanel(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  useEffect(() => {
    if (!panel) return;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  const save = useCallback((c: { analytics: boolean; marketing: boolean }) => {
    const choice: ConsentChoice = { v: CONSENT_VERSION, ts: Date.now(), ...c };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
    } catch {
      /* private mode: choice lasts for this page view only */
    }
    setAnalytics(c.analytics);
    setMarketing(c.marketing);
    apply(c);
    setBanner(false);
    setPanel(false);
  }, []);

  const btn = "rounded-full px-5 py-2.5 text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sea-500 focus-visible:ring-offset-2";
  const primary = `${btn} bg-sea-900 text-white hover:bg-sea-700`;
  const secondary = `${btn} border border-sea-900/20 bg-white text-sea-900 hover:border-sea-900/50`;

  return (
    <>
      {banner && !panel && (
        <section
          role="region"
          aria-label={t.region}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-6xl rounded-2xl border border-sea-100 bg-white p-4 shadow-2xl sm:p-5 lg:bottom-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
            <div className="flex gap-3">
              <span aria-hidden className="mt-0.5 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sea-100 text-sea-700 sm:flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                  <path d="M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01" />
                </svg>
              </span>
              <div>
                <p className="font-bold text-sea-950">{t.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {t.body}{" "}
                  <Link href="/cookie-policy" className="font-semibold text-sea-700 underline">
                    {t.policy}
                  </Link>
                </p>
              </div>
            </div>
            <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
              <button type="button" onClick={() => setPanel(true)} className={`${secondary} col-span-2 sm:col-span-1`}>
                {t.manage}
              </button>
              <button type="button" onClick={() => save({ analytics: false, marketing: false })} className={primary}>
                {t.necessary}
              </button>
              <button type="button" onClick={() => save({ analytics: true, marketing: true })} className={primary}>
                {t.accept}
              </button>
            </div>
          </div>
        </section>
      )}

      {panel && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-sea-950/50 p-3 sm:items-center" onClick={() => setPanel(false)}>
          <div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl outline-none sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="cookie-prefs-title" className="font-display text-xl font-bold text-sea-950">
                {t.prefs}
              </h2>
              <button type="button" onClick={() => setPanel(false)} aria-label={t.close} className="-m-1 p-1 text-2xl leading-none text-slate-400 hover:text-sea-900">
                ×
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {t.choose}{" "}
              <Link href="/cookie-policy" onClick={() => setPanel(false)} className="font-semibold text-sea-700 underline">
                {t.policy}
              </Link>
              .
            </p>
            <ul className="mt-5 divide-y divide-sea-100 border-y border-sea-100">
              <Category title={t.nTitle} text={t.nText} checked disabled />
              <Category title={t.aTitle} text={t.aText} checked={analytics} onChange={setAnalytics} />
              <Category title={t.mTitle} text={t.mText} checked={marketing} onChange={setMarketing} />
            </ul>
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button type="button" onClick={() => save({ analytics: false, marketing: false })} className={secondary}>
                {t.necessary}
              </button>
              <button type="button" onClick={() => save({ analytics, marketing })} className={secondary}>
                {t.save}
              </button>
              <button type="button" onClick={() => save({ analytics: true, marketing: true })} className={primary}>
                {t.accept}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Category({ title, text, checked, disabled, onChange }: { title: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <li className="flex items-start justify-between gap-4 py-4">
      <div>
        <p className="font-semibold text-sea-950">{title}</p>
        <p className="mt-1 text-sm text-slate-600">{text}</p>
      </div>
      <label className="relative mt-1 inline-flex shrink-0 cursor-pointer items-center">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          aria-label={title}
        />
        <span className="h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-sea-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-60 peer-focus-visible:ring-2 peer-focus-visible:ring-sea-500 peer-focus-visible:ring-offset-2" />
        <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
      </label>
    </li>
  );
}

/** Footer link that reopens the preferences panel. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const t = T[useLang()];
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className={className}>
      {t.settings}
    </button>
  );
}
