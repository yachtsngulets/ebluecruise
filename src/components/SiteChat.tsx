"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SupportChat, isChatPage } from "@/components/SupportChat";

/** Sales pages get the support chat panel; every other page keeps the plain WhatsApp button. */
export function SiteChat({ fallback }: { fallback: ReactNode }) {
  const path = usePathname() || "/";
  return isChatPage(path) ? <SupportChat /> : <>{fallback}</>;
}
