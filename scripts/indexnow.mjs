// Runs in GitHub Actions after a push to main.
// 1. Waits until Vercel serves the pushed commit. 2. Hashes the visible text of every sitemap page.
// 3. Pages whose text changed get a new lastmod in src/content/lastmod.json and are sent to IndexNow.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://ebluecruise.com";
const KEY = readFileSync("src/lib/indexnow.ts", "utf8").match(/INDEXNOW_KEY = "([0-9a-f]+)"/)[1];
const SHA = process.env.GITHUB_SHA;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForDeploy() {
  for (let i = 0; i < 60; i++) {
    const v = await fetch(`${SITE}/api/version`, { cache: "no-store" }).then((r) => r.json()).catch(() => ({}));
    if (v.sha === SHA) return true;
    await sleep(20_000);
  }
  return false;
}

const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<(title|meta)[^>]*>/gi, (m) => ` ${m.match(/content="([^"]*)"/)?.[1] ?? ""} `) // keep title/meta text
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

async function main() {
  if (!(await waitForDeploy())) {
    console.log("Deploy for", SHA, "not live after 20 minutes; skipping.");
    return;
  }
  // Main sitemap plus the language sitemaps (/de, /it, /es) listed in robots.txt.
  const robots = await fetch(`${SITE}/robots.txt`, { cache: "no-store" }).then((r) => r.text());
  const maps = [...robots.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]);
  if (!maps.length) maps.push(`${SITE}/sitemap.xml`);
  const paths = [];
  for (const url of maps) {
    const xml = await fetch(url, { cache: "no-store" }).then((r) => r.text());
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const p = m[1].replace(SITE, "") || "/";
      if (!paths.includes(p)) paths.push(p);
    }
  }
  const file = "src/content/lastmod.json";
  const state = JSON.parse(readFileSync(file, "utf8"));
  const today = new Date().toISOString().slice(0, 10);
  const changed = [];
  for (let i = 0; i < paths.length; i += 8) {
    await Promise.all(
      paths.slice(i, i + 8).map(async (p) => {
        const html = await fetch(SITE + p, { cache: "no-store" }).then((r) => (r.ok ? r.text() : null)).catch(() => null);
        if (!html) return;
        const hash = createHash("sha1").update(text(html)).digest("hex");
        if (state[p]?.hash !== hash) {
          state[p] = { hash, lastmod: today };
          changed.push(p);
        }
      }),
    );
  }
  for (const p of Object.keys(state)) if (!paths.includes(p)) delete state[p];
  const sorted = Object.fromEntries(Object.keys(state).sort().map((k) => [k, state[k]]));
  writeFileSync(file, JSON.stringify(sorted, null, 1) + "\n");
  console.log(`${changed.length} of ${paths.length} pages changed`);
  if (!changed.length) return;
  for (let i = 0; i < changed.length; i += 10000) {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: changed.slice(i, i + 10000).map((p) => SITE + p) }),
    });
    console.log("IndexNow status", res.status, "for", changed.length, "URLs");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
