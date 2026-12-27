import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ebluecruise.com collects, uses and protects your personal data under the Turkish KVKK and the EU GDPR.",
  alternates: { canonical: "/privacy-policy" },
};

const body = `
This policy explains what personal data **${site.name}** collects, why, and what your rights are. It follows the Turkish Personal Data Protection Law No. 6698 (KVKK) and, for guests in the European Union and the UK, the General Data Protection Regulation (GDPR).

## 1. Who is responsible

The data controller is **${site.legal.company}**, together with its travel agency **${site.legal.agency}** (TÜRSAB licence No. ${site.legal.licence}), Tepe, Kordon Cd. 6/4, 48700 Marmaris, Muğla, Türkiye.

For any privacy question or request, write to [${site.email}](mailto:${site.email}).

## 2. What we collect

- **Quote and booking requests.** Your name, email address, phone or WhatsApp number, country, number of guests, travel dates, budget, the boats or routes you are interested in, and your message.
- **Cabin bookings.** The data above plus the cabins and number of guests you request.
- **Newsletter.** Your email address and the page where you signed up.
- **Charter portal.** If we invite you to the guest portal: your name, email address, login details, the documents and preference lists you fill in, and messages you exchange with us there.
- **When you contact us directly** by email, phone or WhatsApp: the content of those conversations.
- **Technical data.** Our hosting provider records basic technical data such as your IP address, browser type and the pages requested, to keep the site secure and running.
- **Enquiry statistics.** When you send a form or tap a WhatsApp button, we record the date, the page, the boat or route, your country, and trip details such as dates, group size and budget, to see which pages are useful. These records do not contain your name, contact details or message.

- **Analytics and marketing cookies.** Only if you allow them in our cookie banner. See our [Cookie Policy](/cookie-policy).

We never load analytics or advertising tools before you give consent, and you can withdraw it at any time.

## 3. Why we use your data

- To answer your request and send you yacht options and prices.
- To prepare, confirm and carry out your charter, including contracts, payments, crew and boat arrangements. This is necessary to perform a contract with you.
- To meet legal duties, for example accounting, tax and travel agency rules.
- To send you our newsletter, only if you subscribed. You can unsubscribe at any time with the link in every email.
- To keep the website and the portal secure.

## 4. Who we share it with

We share only what is needed:

- **Yacht owners, captains and local partners** who operate your charter, such as transfer providers.
- **Service providers** that run the website for us: Vercel (hosting), Supabase (database and portal login) and Resend (sending emails). They process data only on our instructions.
- **Authorities**, when the law requires it, for example port authorities and crew lists for a cruise.

Some of these providers store data outside Türkiye, for example in the European Union or the United States. Where this happens, we rely on the safeguards the law requires.

We never sell your personal data.

## 5. How long we keep it

We keep request data for as long as needed to answer you and follow up, and booking records for the period required by Turkish commercial and tax law. Newsletter data is kept until you unsubscribe. Portal accounts are closed on request or when they are no longer needed.

## 6. Your rights

Under KVKK article 11 and the GDPR you can ask us to:

- tell you whether we process your data and give you a copy,
- correct data that is wrong or incomplete,
- delete your data when there is no longer a reason to keep it,
- restrict or object to processing, including for marketing,
- send your data to you or another company in a common format,
- tell you who we have shared it with.

Send your request to [${site.email}](mailto:${site.email}). We reply within 30 days. You also have the right to complain to the Turkish Personal Data Protection Authority (KVKK) or to the data protection authority in your country.

## 7. Cookies

See our [Cookie Policy](/cookie-policy).

## 8. Changes

We may update this policy. The date at the top shows the latest version.
`;

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" subtitle="How we handle your personal data." href="/privacy-policy" body={body} />;
}
