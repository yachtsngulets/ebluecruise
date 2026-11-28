import data from "@/content/blog.json";

export type Post = { n: number; slug: string; title: string; description: string; body: string; minutes: number };

export const posts: Post[] = (data as Post[]).slice().sort((a, b) => a.n - b.n);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postHref = (p: Post) => `/blog/${p.slug}`;
