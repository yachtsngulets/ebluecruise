import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { del, get, list, put } from "@vercel/blob";
import { yachts } from "@/lib/content";

/**
 * Enquiry statistics: one small JSON file per enquiry in the private Vercel Blob store.
 * Never holds a name, email, phone number or message; those are only in the office email.
 * Shown at /ofis/talepler.
 */
export type EnquiryKind = "quote" | "birthday" | "cabin" | "whatsapp";
export type Enquiry = {
  id: string;
  at: string;
  kind: EnquiryKind;
  /** Boat slug when the enquiry names one of our boats. */
  boat?: string;
  /** What the form was opened for: boat, route or cabin cruise title. */
  interest?: string;
  /** Page the form (or WhatsApp button) is on, the page before it, the first page of the visit, and the outside source. */
  page?: string;
  from?: string;
  landing?: string;
  ref?: string;
  /** ISO country: phone code on forms, visitor's connection for WhatsApp taps. */
  country?: string;
  lang?: string;
  guests?: number;
  dateFrom?: string;
  dateTo?: string;
  destination?: string;
  boatType?: string;
  budget?: string;
};

const env = process.env.VERCEL_ENV ?? "development";
const DATA = `enquiries/${env}/`;
const TESTS = `enquiry-tests/${env}/`;
const hasBlob = Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
/** Local development without a Blob store writes to .data/ instead. */
const localDir = !hasBlob && !process.env.VERCEL ? ".data" : null;

export const logReady = hasBlob || Boolean(localDir);

const store = {
  async put(path: string, body: string) {
    if (localDir) {
      await mkdir(`${localDir}/${path.slice(0, path.lastIndexOf("/"))}`, { recursive: true });
      return writeFile(`${localDir}/${path}`, body);
    }
    await put(path, body, { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
  },
  async list(prefix: string): Promise<string[]> {
    if (localDir) return (await readdir(`${localDir}/${prefix}`).catch(() => [])).map((f) => prefix + f);
    const out: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      out.push(...page.blobs.map((b) => b.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return out;
  },
  async read(path: string): Promise<string | null> {
    if (localDir) return readFile(`${localDir}/${path}`, "utf8").catch(() => null);
    const res = await get(path, { access: "private" });
    return res?.statusCode === 200 ? new Response(res.stream).text() : null;
  },
  async remove(path: string) {
    if (localDir) return rm(`${localDir}/${path}`, { force: true });
    await del(path);
  },
};

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ı/g, "i").replace(/[^a-z0-9]+/g, " ").trim();
// Longest name first, so "Caferoglu 10" is not read as a shorter name inside it.
const boatNames = yachts.map((y) => ({ slug: y.slug, name: plain(y.name) })).sort((a, b) => b.name.length - a.name.length);

/** The boat an enquiry is about: named in the "asking about" text, otherwise the boat page it came from. */
export function boatOf(interest: string, ...pages: (string | undefined)[]): string | undefined {
  const text = ` ${plain(interest)} `;
  const named = interest && boatNames.find((b) => b.name && text.includes(` ${b.name} `));
  if (named) return named.slug;
  if (interest) return undefined;
  for (const p of pages) {
    const slug = p?.split("/").filter(Boolean).at(-1);
    if (slug && p!.split("/").length > 2 && yachts.some((y) => y.slug === slug)) return slug;
  }
}

const path = (v: unknown) => (typeof v === "string" && /^\/[\w\-./%]*$/.test(v) ? v.slice(0, 160) : undefined);
const country = (v: unknown) => (typeof v === "string" && /^[A-Z]{2}$/.test(v) ? v : undefined);

/** Reads what the visitor's browser sent about the visit; anything that does not look right is dropped. */
export function parseTrail(raw: unknown): Pick<Enquiry, "from" | "landing" | "ref"> {
  try {
    const t = (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown> | null;
    const ref = typeof t?.ref === "string" && /^[\w\-.]{1,80}$/.test(t.ref) ? t.ref.toLowerCase() : undefined;
    return { from: path(t?.from), landing: path(t?.landing), ref };
  } catch {
    return {};
  }
}

/** Saves one enquiry. Never throws: statistics must not get in the way of the enquiry itself. */
export async function logEnquiry(e: Omit<Enquiry, "id" | "at">): Promise<void> {
  if (!logReady) return;
  try {
    const at = new Date().toISOString();
    const id = `${at.replace(/[:.]/g, "-")}_${randomUUID().slice(0, 8)}`;
    const row: Enquiry = { id, at, ...e, page: path(e.page), country: country(e.country), interest: e.interest?.slice(0, 120) || undefined };
    await store.put(`${DATA}${id}.json`, JSON.stringify(row));
  } catch (err) {
    console.error("Enquiry statistics not saved", err);
  }
}

const idOf = (p: string) => p.slice(p.lastIndexOf("/") + 1).replace(/\.json$/, "");

/** All enquiries, newest first; the ones the office marked as a test are flagged. */
export async function readEnquiries(): Promise<(Enquiry & { test: boolean })[]> {
  const [files, tests] = await Promise.all([store.list(DATA), store.list(TESTS)]);
  const testIds = new Set(tests.map(idOf));
  const rows: (Enquiry & { test: boolean })[] = [];
  for (let i = 0; i < files.length; i += 50) {
    const part = await Promise.all(files.slice(i, i + 50).map((f) => store.read(f)));
    for (const body of part) {
      if (!body) continue;
      const e = JSON.parse(body) as Enquiry;
      rows.push({ ...e, test: testIds.has(e.id) });
    }
  }
  return rows.sort((a, b) => b.at.localeCompare(a.at));
}

export async function markTest(id: string, test: boolean) {
  if (!/^[\w-]{10,60}$/.test(id)) return;
  if (test) await store.put(`${TESTS}${id}.json`, "{}");
  else await store.remove(`${TESTS}${id}.json`);
}
