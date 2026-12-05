import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const faq = z.object({
  q: z.string(),
  a: z.string(),
});

const point = z.object({
  title: z.string(),
  body: z.string(),
});

/** Halaman pilar layanan (money pages) — URL root /[slug] */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    heroImage: z.string(),
    heroAlt: z.string(),
    sortOrder: z.number().default(99),
    intro: z.object({
      lead: z.string(),
      body: z.array(z.string()).default([]),
    }),
    painPoints: z.array(point).default([]),
    scope: z
      .array(
        z.object({
          heading: z.string(),
          body: z.string(),
          items: z
            .array(z.object({ name: z.string(), spec: z.string() }))
            .default([]),
        })
      )
      .default([]),
    compliance: z.object({
      intro: z.string(),
      points: z.array(point).default([]),
    }),
    workflow: z.array(point).default([]),
    faq: z.array(faq).default([]),
    related: z.array(z.string()).default([]),
    updatedDate: z.coerce.date().optional(),
  }),
});

/** Halaman sektor — URL /sektor/[slug] */
const sectors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sectors' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    heroImage: z.string(),
    heroAlt: z.string(),
    sortOrder: z.number().default(99),
    intro: z.object({
      lead: z.string(),
      body: z.array(z.string()).default([]),
    }),
    challenges: z.array(point).default([]),
    services: z.array(z.string()).default([]),
    scope: z.array(point).default([]),
    faq: z.array(faq).default([]),
    related: z.array(z.string()).default([]),
    updatedDate: z.coerce.date().optional(),
  }),
});

/** Lingkup pekerjaan / dokumentasi — URL /portfolio */
const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    sector: z.string(),
    services: z.array(z.string()).default([]),
    location: z.string(),
    description: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    scope: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    sortOrder: z.number().default(99),
  }),
});

/** Artikel blog — URL /blog/[slug] */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    heroImage: z.string().default('/images/blog/placeholder.webp'),
    heroAlt: z.string().default('Pekerjaan kontraktor terpadu di Batam'),
    primaryService: z.string(),
    secondaryService: z.string().optional(),
    targetSectors: z.array(z.string()).default([]),
    author: z.string().default('Tim Teknis Kontraktor Batam'),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { services, sectors, portfolio, blog };
