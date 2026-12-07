import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies ebluecruise.com uses, why, and how to change your choice. Analytics and marketing cookies are only used with your consent.",
  alternates: { canonical: "/cookie-policy" },
};

const body = `
Cookies are small text files that a website stores in your browser. Similar technologies, such as your browser's local storage, work the same way, and this page covers them too. Here is what **${site.name}** uses, and how you stay in control.

## 1. The short version

When you first visit, we ask for your choice in a cookie banner. Until you say yes, we only use **strictly necessary** storage. Analytics and marketing tools are **not loaded at all** before you agree, and you can change your mind at any time with the **Cookie settings** link at the bottom of every page.

## 2. Your choices

| Category | What it does | Default |
|---|---|---|
| Strictly necessary | Runs the website, keeps you signed in to the charter portal and remembers your cookie choice | Always on |
| Analytics | Counts visits and shows us which pages help visitors, so we can improve the site | Off until you allow it |
| Marketing | Measures our advertising and lets platforms such as Google and Meta show you relevant ads | Off until you allow it |

You can choose **Accept all**, **Necessary only**, or pick categories one by one under **Manage preferences**. Saying no is as easy as saying yes, and it does not change how the site works for you.

## 3. Strictly necessary

- **ebc_consent** (local storage): remembers your cookie choice so we do not ask on every page. Kept for 12 months, then we ask again.
- **sb-…-auth-token**: keeps you signed in to the charter portal securely. It is set by our login provider, Supabase, and lasts until you log out or the session expires. Only used if you log in.

These are needed for the site to work, so they do not need your consent.

## 4. Analytics (only with your consent)

If you allow analytics, we use **Google Analytics 4** (Google Ireland Ltd.) to see, in aggregate, how visitors find and use the site. Cookies set: **_ga** and **_ga_…**, kept for up to 13 months. IP addresses are not stored by Google Analytics 4. If you later withdraw consent, we delete these cookies from your browser.

## 5. Marketing (only with your consent)

If we run advertising, marketing cookies from Google Ads or Meta may be used to measure whether our ads lead to enquiries. They are only set if you allow marketing cookies. We use **Google Consent Mode v2**, which tells Google's tools what you chose so they respect it.

## 6. Third-party content

When you click a WhatsApp, Google Maps or email link, you leave our website. Those services use their own cookies under their own policies.

## 7. How to change or withdraw your consent

- Click **Cookie settings** at the bottom of any page and change your choices.
- You can also delete or block cookies in your browser settings. If you block the portal cookies, you will not be able to log in to the charter portal, but the rest of the website keeps working.

## 8. Changes

If we add new cookies, we will update this page and ask for your consent again where the law requires it.

Questions? Write to [${site.email}](mailto:${site.email}). See also our [Privacy Policy](/privacy-policy).
`;

export default function CookiePolicyPage() {
  return <LegalPage title="Cookie Policy" subtitle="Which cookies we use, and why." href="/cookie-policy" body={body} />;
}
