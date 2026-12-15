"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { AnyLang } from "@/i18n/config";

const LangContext = createContext<AnyLang>("en");

/** Page language for client components (prices, forms, cookie banner). Server components get `lang` as a prop. */
export function LangProvider({ lang, children }: { lang: AnyLang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
