import { getCollection, type CollectionEntry } from 'astro:content';

/** Artikel yang boleh tampil: sudah terbit dan punya tanggal. */
export async function getPublishedArticles(): Promise<
  CollectionEntry<'blog'>[]
> {
  const articles = await getCollection('blog', ({ data }) => !data.draft);
  return articles.sort((a, b) => {
    const da = a.data.pubDate?.getTime() ?? 0;
    const db = b.data.pubDate?.getTime() ?? 0;
    return db - da;
  });
}

export function formatDate(date?: Date): string {
  if (!date) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
