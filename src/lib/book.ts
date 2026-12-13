import syllabus from '../data/syllabus-map.json';
import { url } from '../config/site';

export interface Subunit {
  code: string;
  title: string;
  slug: string;
  url: string;
}
export interface Chapter {
  number: number;
  slug: string;
  title: string;
  hours: number | null;
  subunits: Subunit[];
}

export const course = syllabus.course;
export const chapters: Chapter[] = syllabus.chapters.map((c) => ({
  number: c.number,
  slug: c.slug,
  title: c.title,
  hours: c.hours,
  subunits: c.subunits.map((s) => ({ code: s.code, title: s.title, slug: s.slug, url: s.url })),
}));

export function getChapter(n: number): Chapter {
  const c = chapters.find((x) => x.number === n);
  if (!c) throw new Error(`No chapter ${n}`);
  return c;
}

export function findSubunit(code: string): (Subunit & { chapter: Chapter }) | undefined {
  for (const c of chapters) {
    const s = c.subunits.find((x) => x.code === code);
    if (s) return { ...s, chapter: c };
  }
  return undefined;
}

export interface ReadingStop {
  key: string; // progress key: chapter-1 or 1.2
  title: string;
  href: string;
  label: string;
}

/** The whole book in reading order: chapter opener, then its subunits. */
export const readingOrder: ReadingStop[] = chapters.flatMap((c) => [
  { key: `chapter-${c.number}`, title: c.title, href: url(`/chapter-${c.number}/`), label: `Chapter ${c.number}` },
  ...c.subunits.map((s) => ({ key: s.code, title: s.title, href: url(s.url), label: s.code })),
]);

export function neighbours(key: string) {
  const i = readingOrder.findIndex((r) => r.key === key);
  return { prev: i > 0 ? readingOrder[i - 1] : undefined, next: i >= 0 ? readingOrder[i + 1] : undefined };
}

export const totalSubunits = chapters.reduce((n, c) => n + c.subunits.length, 0);
