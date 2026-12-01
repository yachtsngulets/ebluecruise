import specs from "@/content/specs.json";

export type SpecRow = [label: string, value: string];

const all = specs as unknown as Record<string, SpecRow[]>;

export const getSpecs = (slug: string): SpecRow[] => all[slug] ?? [];
