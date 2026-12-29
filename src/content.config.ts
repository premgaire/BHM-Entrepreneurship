import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Pages generated from the Word manuscript by scripts/convert_book.py. */
const book = defineCollection({
  loader: glob({ pattern: 'chapter-*/*.md', base: './src/content/book' }),
  schema: z.object({
    title: z.string(),
    code: z.string(),
    chapter: z.number(),
    order: z.number(),
    page: z.string(),
    description: z.string(),
  }),
});

/** Appendices, glossary, preface etc. (also generated). */
const extras = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/extras' }),
  schema: z.object({ title: z.string(), description: z.string() }),
});

/**
 * Hand-written material that is not yet in the manuscript: the Unit 8 merge and
 * topics PU has examined but Draft 2 does not cover, and depth added for real search queries
 * (search-intent; see the GSC audit notes in src/data/seo.ts). Rendered after the book
 * text of the subunit named in `code`. Never overwritten by the converter.
 */
const additions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/additions' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    reason: z.enum(['unit-8-merge', 'exam-gap', 'search-intent']),
    examRefs: z.array(z.string()).default([]),
    order: z.number().default(1),
  }),
});

export const collections = { book, extras, additions };
