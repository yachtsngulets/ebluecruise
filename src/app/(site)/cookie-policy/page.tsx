import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies ebluecruise.com uses. We only use cookies that are needed for the charter portal login, with no advertising or analytics cookies.",
  alternates: { canonical: "/cookie-policy" },
};

const body = `
Cookies are small text files that a website stores in your browser. This page explains which cookies **${site.name}** uses.

## 1. The short version

We do **not** use advertising, tracking or analytics cookies. You can browse the website, read about the boats and send a request without any cookies being stored.

## 2. Strictly necessary cookies

We only set cookies when you log in to the **charter portal**:

- **sb-…-auth-token**: keeps you signed in to the charter portal securely. It is set by our login provider, Supabase, and lasts until you log out or the session expires.

These cookies are needed for the portal to work, so they do not need your consent. They are never used for advertising.

## 3. Third-party content

When you click a WhatsApp, Google Maps or email link, you leave our website. Those services use their own cookies under their own policies.

## 4. How to control cookies

You can delete or block cookies in your browser settings at any time. If you block the portal cookies, you will not be able to log in to the charter portal, but the rest of the website will keep working.

## 5. Changes

If we add new cookies, for example to measure visits, we will update this page and ask for your consent first where the law requires it.

Questions? Write to [${site.email}](mailto:${site.email}). See also our [Privacy Policy](/privacy-policy).
`;

export default function CookiePolicyPage() {
  return <LegalPage title="Cookie Policy" subtitle="Which cookies we use, and why." href="/cookie-policy" body={body} />;
}
