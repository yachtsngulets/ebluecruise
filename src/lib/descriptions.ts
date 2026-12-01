import descriptions from "@/content/descriptions.json";

const all = descriptions as Record<string, string>;

export const getDescription = (slug: string): string | undefined => all[slug];
