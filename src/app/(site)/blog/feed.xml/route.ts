import { postHref, postUpdated, posts } from "@/lib/blog";
import { site } from "@/lib/site";

// RSS feed of the blog. Google Discover's "Follow" button and feed readers use it to pick up new posts.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (d: string) => new Date(`${d}T09:00:00+03:00`).toUTCString();

export function GET() {
  const items = posts
    .toSorted((a, b) => postUpdated(b).localeCompare(postUpdated(a)) || b.n - a.n)
    .map((p) => {
      const url = site.url + postHref(p);
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.description)}</description>
      <pubDate>${rfc822(p.date)}</pubDate>
      <dc:creator>${esc(site.broker.name)}</dc:creator>
      <media:content url="${esc(p.image)}" medium="image" />
    </item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>ebluecruise blog</title>
    <link>${site.url}/blog</link>
    <atom:link href="${site.url}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <description>Blue cruise and yacht charter guides for Turkey, Greece and Croatia.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
