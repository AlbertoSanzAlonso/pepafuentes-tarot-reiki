import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export const BLOG_CATEGORIES = ['Tarot', 'Reiki', 'Acompañamiento Consciente'] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export function getPostSlug(post: BlogPost): string {
  return post.id.replace(/\.md$/i, '');
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatBlogDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
