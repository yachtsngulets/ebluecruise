/**
 * Barış, 2026-12-22: every link from ebluecruise.com to another site is rel="nofollow",
 * except yachtsngulets.com and miryaguletcharter.com, which stay followed.
 */
const FOLLOWED = ["yachtsngulets.com", "miryaguletcharter.com"];

export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !/^https?:\/\/([a-z0-9-]+\.)*ebluecruise\.com(\/|$|\?|#)/i.test(href);

/** rel value for a link: adds nofollow to external links outside the followed sites, keeping any rel already set. */
export function extRel(href: string, rel?: string): string | undefined {
  if (!isExternal(href)) return rel;
  const host = href.replace(/^https?:\/\//i, "").split(/[/?#]/)[0].toLowerCase();
  if (FOLLOWED.some((d) => host === d || host.endsWith("." + d))) return rel;
  const parts = new Set((rel ?? "noopener noreferrer").split(/\s+/).filter(Boolean));
  parts.add("nofollow");
  return [...parts].join(" ");
}
