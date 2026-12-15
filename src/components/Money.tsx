"use client";

import { useSyncExternalStore } from "react";
import { useLang } from "@/i18n/LangProvider";
import { ui } from "@/i18n/ui";
import { CURRENCIES, SYMBOL, convert, formatMoney, isCurrency, type Currency, type FxRates } from "@/lib/currency";

/*
 * Currency display store. The server (and Googlebot) always renders euros; after hydration a visitor who picked
 * USD, GBP or AUD (or whose browser suggests one) sees "≈" prices converted with the day's ECB rate.
 * Rates are only downloaded when a non-euro currency is in use, so euro visitors pay nothing for this.
 */
const PICK_KEY = "ebc_currency";
const FX_KEY = "ebc_fx";
const FX_MAX_AGE = 12 * 3600 * 1000;

type State = { cur: Currency; fx: FxRates | null };
const SERVER: State = { cur: "EUR", fx: null };
let state: State = SERVER;
let started = false;
const listeners = new Set<() => void>();

const emit = (next: State) => {
  state = next;
  listeners.forEach((l) => l());
};

const isBot = () => /bot|crawl|spider|slurp|lighthouse|headless|google|bing|yandex|baidu/i.test(navigator.userAgent);

/** First visit, nothing picked: suggest from the time zone (UK, Australia, US English). */
function guess(): Currency {
  if (isBot()) return "EUR";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    if (tz === "Europe/London" || tz === "Europe/Belfast") return "GBP";
    if (tz.startsWith("Australia/")) return "AUD";
    if (tz.startsWith("America/") && navigator.language === "en-US") return "USD";
  } catch {}
  return "EUR";
}

function cachedFx(): FxRates | null {
  try {
    const c = JSON.parse(localStorage.getItem(FX_KEY) ?? "null");
    return c && Date.now() - c.at < FX_MAX_AGE ? c.fx : null;
  } catch {
    return null;
  }
}

async function loadFx(cur: Currency) {
  if (cur === "EUR") return emit({ cur, fx: state.fx });
  const hit = state.fx ?? cachedFx();
  if (hit) return emit({ cur, fx: hit });
  emit({ cur, fx: null });
  try {
    const res = await fetch("/api/fx");
    if (!res.ok) return;
    const fx: FxRates = await res.json();
    localStorage.setItem(FX_KEY, JSON.stringify({ at: Date.now(), fx }));
    if (state.cur === cur) emit({ cur, fx });
  } catch {}
}

function start() {
  if (started) return;
  started = true;
  let picked: string | null = null;
  try {
    picked = localStorage.getItem(PICK_KEY);
  } catch {}
  loadFx(isCurrency(picked) ? picked : guess());
}

function subscribe(l: () => void) {
  listeners.add(l);
  queueMicrotask(start);
  return () => listeners.delete(l);
}

const useCurrency = () => useSyncExternalStore(subscribe, () => state, () => SERVER);

export function setCurrency(cur: Currency) {
  try {
    localStorage.setItem(PICK_KEY, cur);
  } catch {}
  loadFx(cur);
}

/** A euro amount. Renders "€12,500" on the server; "≈ $13,650" in the browser when another currency is chosen. */
export function Money({ eur }: { eur: number }) {
  const { cur, fx } = useCurrency();
  const lang = useLang();
  const shown: Currency = fx ? cur : "EUR";
  if (shown === "EUR") return <>{formatMoney(eur, "EUR", lang)}</>;
  return (
    <span title={`${formatMoney(eur, "EUR", lang)}: ${ui(lang).contractEuro}`} className="whitespace-nowrap">
      ≈&nbsp;{formatMoney(convert(eur, shown, fx), shown, lang)}
    </span>
  );
}

/** Short note shown next to price tables, only while a converted currency is on screen. */
export function FxNote({ className = "" }: { className?: string }) {
  const { cur, fx } = useCurrency();
  const lang = useLang();
  if (cur === "EUR" || !fx) return null;
  return (
    <span className={className}>
      {" "}{ui(lang).fxNote(cur, fx.date)}
    </span>
  );
}

/** Compact currency picker for the header. */
export function CurrencySelect({ className = "" }: { className?: string }) {
  const { cur } = useCurrency();
  const lang = useLang();
  return (
    <label className={`relative inline-flex items-center ${className}`}>
      <span className="sr-only">{ui(lang).currency}</span>
      <select
        value={cur}
        onChange={(e) => isCurrency(e.target.value) && setCurrency(e.target.value)}
        className="h-9 cursor-pointer appearance-none rounded-full border border-sea-950/25 bg-transparent py-1 pl-3 pr-7 text-sm font-bold text-sea-950 hover:border-sea-950/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sea-950"
      >
        {CURRENCIES.map((c) => (
          <option key={c} value={c}>
            {SYMBOL[c]} {c}
          </option>
        ))}
      </select>
      <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="pointer-events-none absolute right-2.5 text-sea-950">
        <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    </label>
  );
}

/** For client components that need plain text (e.g. inside <option>): returns a formatter like Money's. */
export function useMoneyText() {
  const { cur, fx } = useCurrency();
  const lang = useLang();
  const shown: Currency = fx ? cur : "EUR";
  return (eur: number) => (shown === "EUR" ? formatMoney(eur, "EUR", lang) : `≈ ${formatMoney(convert(eur, shown, fx), shown, lang)}`);
}

/** Currency code for table columns: "EUR", or e.g. "USD ≈" while a converted currency is shown. */
export function CurrencyCode() {
  const { cur, fx } = useCurrency();
  return <>{cur === "EUR" || !fx ? "EUR" : `${cur} ≈`}</>;
}
