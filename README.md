# ebluecruise.com

Public blue cruise site + private Charter Portal. English only.

- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind CSS 4), hosted on Vercel
- **Portal backend:** Supabase (Postgres + Auth + Realtime chat + private Storage)
- **Email:** Resend (portal invites, quote requests)
- **Content:** Sanity CMS (yachts, routes, places, cabin tours, blog) — to be added

## Structure

```
src/app/(site)/        public marketing site (header, footer, pages)
src/app/portal/        Charter Portal (login, charter screen; /portal/demo shows sample data)
src/components/        shared UI
src/lib/supabase/      Supabase clients (server / browser)
supabase/migrations/   database schema + Row Level Security
```

## Portal roles

| Data | Admin / Broker | Group leader | Yacht representative |
|---|---|---|---|
| Yacht, route, dates, guest, broker | ✅ | ✅ | ✅ |
| Confirmation date, financials, contract | ✅ | ✅ | ❌ |
| Chat | ✅ | ✅ | ✅ |
| Notes | all | all | only `visible_to_yacht` |

Enforced in the database by RLS (`supabase/migrations/0001_charter_portal.sql`).
Guest and yacht access ends at 23:59 Europe/Istanbul on the charter end date.

## Local development

```bash
cp .env.example .env.local   # fill in Supabase / Resend keys
npm install
npm run dev
```
