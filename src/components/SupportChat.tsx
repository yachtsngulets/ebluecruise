"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { countWhatsApp } from "@/lib/visit-trail";

/**
 * Fraser-style "online support" panel that routes to WhatsApp.
 * No third-party script: plain client component, nothing loads until the page is idle.
 *
 * - Shown only on the sales pages listed in CHAT_PATHS (other pages keep the small WhatsApp button).
 * - Desktop (lg+): the panel opens by itself after AUTO_OPEN_MS, once per visit.
 * - Phones: no full-screen takeover (Google intrusive-interstitial guidance). A small greeting
 *   bubble appears above the bottom bar instead; tapping it opens the panel.
 * - Waits until the cookie banner has been answered, so the two never stack.
 * - Closing it is remembered for DISMISS_DAYS; it then stays a round button until clicked.
 */

const CATEGORY_PATHS = [
  "/gulet-charter",
  "/motorsailer-charter",
  "/motor-yacht-charter",
  "/trawler-charter",
  "/catamaran-charter",
  "/bareboat-charter",
];
const CHAT_PATHS = ["/", "/all-boats", "/3-nights-charter", "/all-inclusive-gulet-cruise-bodrum", "/low-season-gulet-cruises", "/birthday-boat-trips", ...CATEGORY_PATHS];

export function isChatPage(path: string) {
  return CHAT_PATHS.includes(path) || path.startsWith("/all-boats/");
}

const AUTO_OPEN_MS = 8000;
const DISMISS_DAYS = 7;
const DISMISS_KEY = "ebc_chat_dismissed";
const SHOWN_KEY = "ebc_chat_shown"; // sessionStorage: auto-open once per visit
const CONSENT_KEY = "ebc_consent";

function greetingFor(path: string) {
  if (path.startsWith("/all-boats/")) return "Hi there! Would you like to check this boat's availability for your dates?";
  if (path === "/3-nights-charter") return "Hi there! Planning a short 3-night blue cruise? Tell me your dates and group size.";
  if (path === "/all-inclusive-gulet-cruise-bodrum") return "Hi there! Interested in an all-inclusive gulet cruise from Bodrum? Ask me anything.";
  if (path === "/low-season-gulet-cruises") return "Hi there! Looking at May or October? Tell me your dates and I'll check which boats are free.";
  if (path === "/birthday-boat-trips") return "Hi there! Planning a birthday at sea? Tell me the date and how many are coming.";
  return "Hi there! Are you looking to charter a gulet or yacht?";
}

function recentlyDismissed() {
  try {
    const t = Number(localStorage.getItem(DISMISS_KEY) || 0);
    return Date.now() - t < DISMISS_DAYS * 864e5;
  } catch {
    return false;
  }
}

const WaIcon = ({ size = 28 }: { size?: number }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" aria-hidden>
    <path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1-1.6-1.5-3.5-1.5-5.4C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.9 1.1 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3z" />
  </svg>
);

export function SupportChat() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false); // phone-only greeting bubble
  const [msg, setMsg] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const b = site.broker;
  const greeting = greetingFor(path);

  // Auto-open once per visit, after a delay, never over the cookie banner.
  useEffect(() => {
    if (recentlyDismissed()) return;
    try {
      if (sessionStorage.getItem(SHOWN_KEY)) return;
    } catch {}
    let timer: ReturnType<typeof setTimeout>;
    const tryOpen = () => {
      let consentDone = true;
      try {
        consentDone = !!localStorage.getItem(CONSENT_KEY);
      } catch {}
      if (!consentDone) {
        timer = setTimeout(tryOpen, 3000);
        return;
      }
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      // Desktop boat pages: nothing pops up, so the price card (with Barış's WhatsApp) stays clear.
      if (desktop && path.startsWith("/all-boats/")) return;
      try {
        sessionStorage.setItem(SHOWN_KEY, "1");
      } catch {}
      if (desktop) setOpen(true);
      else setTeaser(true);
    };
    timer = setTimeout(tryOpen, AUTO_OPEN_MS);
    return () => clearTimeout(timer);
  }, [path]);

  const dismiss = () => {
    setOpen(false);
    setTeaser(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
  };

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    const pageName = document.querySelector("h1")?.textContent?.trim();
    const body = [
      msg.trim() || "Hello, I would like information about a blue cruise.",
      "",
      `Page: ${pageName ? `${pageName} – ` : ""}${window.location.origin}${path}`,
    ].join("\n");
    countWhatsApp();
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    setMsg("");
  };

  if (!site.whatsapp) return null;

  return (
    <div className="print:hidden">
      {open && (
        <div
          role="dialog"
          aria-label={`Chat with ${b.firstName} on WhatsApp`}
          className="fixed inset-x-3 bottom-20 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-sea-100 bg-slate-50 shadow-2xl sm:left-auto sm:w-[360px] lg:bottom-24 lg:right-6 lg:h-[460px]"
        >
          <div className="flex items-center justify-between px-3 pt-3">
            <span className="rounded-full bg-[#25D366]/10 px-2.5 py-1 text-xs font-semibold text-[#128C7E]">Online support · WhatsApp</span>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Minimise chat"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm hover:text-sea-950"
            >
              <span className="block h-0.5 w-3.5 rounded bg-current" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-3">
            <div className="mx-auto mt-2 flex w-fit items-center gap-3 rounded-2xl bg-white px-4 py-2.5 shadow-sm">
              <span className="relative">
                <Image src={b.photo} alt={b.name} width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                <span className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-white bg-[#25D366]" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-sea-950">{b.firstName}</span>
                <span className="block text-xs text-slate-500">Yacht Charter Broker</span>
              </span>
            </div>
            <p className="mt-4 max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm text-slate-800 shadow-sm">{greeting}</p>
            <p className="mt-2 max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm text-slate-800 shadow-sm">
              Write your question below and it will open in WhatsApp.
            </p>
          </div>

          <form onSubmit={send} className="m-3 flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            <label htmlFor="ebc-chat-msg" className="sr-only">Your message</label>
            <textarea
              id="ebc-chat-msg"
              ref={inputRef}
              rows={1}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) send(e);
              }}
              placeholder="Write a message..."
              className="max-h-24 flex-1 resize-none bg-transparent px-2 py-1.5 text-base outline-none lg:text-sm"
            />
            <button type="submit" aria-label="Send on WhatsApp" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b]">
              <WaIcon size={20} />
            </button>
          </form>
        </div>
      )}

      {/* Phone greeting bubble: small, above the bottom bar, does not cover the page. */}
      {teaser && !open && (
        <div className="fixed inset-x-3 bottom-20 z-50 flex items-center gap-3 rounded-2xl border border-sea-100 bg-white p-3 shadow-xl lg:hidden">
          <button type="button" onClick={() => { setTeaser(false); setOpen(true); }} className="flex flex-1 items-center gap-3 text-left">
            <Image src={b.photo} alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full object-cover" />
            <span className="text-sm leading-snug text-slate-800">
              <strong className="text-sea-950">{b.firstName}:</strong> {greeting}
            </span>
          </button>
          <button type="button" onClick={dismiss} aria-label="Close" className="px-1 text-xl leading-none text-slate-400">×</button>
        </div>
      )}

      {/* Launcher: desktop only (phones use the WhatsApp button in the bottom bar). */}
      <button
        type="button"
        onClick={() => (open ? dismiss() : setOpen(true))}
        aria-label={open ? "Close chat" : `Chat with ${b.firstName} on WhatsApp`}
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 lg:flex"
      >
        {open ? <span className="text-3xl leading-none">×</span> : <WaIcon size={30} />}
      </button>
    </div>
  );
}
