"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { countWhatsApp, trackEvent, trailFor, visit } from "@/lib/visit-trail";

/** Remembers the page path in memory and counts taps on wa.me links (enquiry statistics at /ofis/talepler). */
export function VisitTrail() {
  const path = usePathname();
  useEffect(() => {
    if (path) visit(path);
  }, [path]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (a?.getAttribute("href")?.startsWith("https://wa.me/")) countWhatsApp();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

/** Hidden field for the enquiry forms: tells the office which page the guest was on before the form. */
export function TrailField() {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const el = input.current;
    const form = el?.form;
    if (!el || !form) return;
    const fill = () => {
      el.value = JSON.stringify(trailFor(window.location.pathname));
    };
    // Capture phase: runs before React collects the form data.
    form.addEventListener("submit", fill, true);
    return () => form.removeEventListener("submit", fill, true);
  }, []);
  return <input ref={input} type="hidden" name="trail" />;
}

/** Reports a sent enquiry form to Google Analytics once (key event "generate_lead"). */
export function useLeadEvent(sent: boolean, form: "quote" | "cabin" | "birthday") {
  useEffect(() => {
    if (sent) trackEvent("generate_lead", { form_type: form });
  }, [sent, form]);
}
