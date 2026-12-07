import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Artikel yang boleh tampil: sudah terbit dan punya tanggal.
 *
 * Urutan: terbaru di atas. Yang dibandingkan hanya tanggal kalender
 * (tahun-bulan-hari di zona Asia/Jakarta), bukan jam, supaya `pubDate` yang
 * ditulis polos seperti `2026-12-07` tidak bergeser karena perbedaan zona
 * waktu mesin build. Bila tanggalnya sama, urutan diambil dari judul agar
 * hasil build selalu sama.
 */
function tanggalKalender(date?: Date): number {
  if (!date) return 0;
  const bagian = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Jakarta',
  }).format(date);
  return Number(bagian.replaceAll('-', ''));
}

export async function getPublishedArticles(): Promise<
  CollectionEntry<'blog'>[]
> {
  const articles = await getCollection('blog', ({ data }) => !data.draft);
  return articles.sort((a, b) => {
    const selisih = tanggalKalender(b.data.pubDate) - tanggalKalender(a.data.pubDate);
    if (selisih !== 0) return selisih;
    return a.data.title.localeCompare(b.data.title, 'id');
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
