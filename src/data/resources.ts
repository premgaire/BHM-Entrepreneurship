/**
 * Download manifest. `npm run downloads` rebuilds public/downloads/ and
 * resources.generated.json from _source_materials/; every page's download
 * panel reads from here, so replacing a file updates the buttons everywhere.
 */
import generated from './resources.generated.json';
import { url } from '../config/site';

export type ResourceKind = 'notes' | 'slides' | 'cases' | 'past-questions' | 'syllabus' | 'assignment' | 'past-paper';

export interface Resource {
  kind: ResourceKind;
  label: string;
  href: string;
  bytes: number;
  format: string;
  pages?: number;
  count?: number;
  credit?: string;
}

const fix = (r: Omit<Resource, 'kind'> & { kind: string }): Resource => ({ ...r, kind: r.kind as ResourceKind, href: url(r.href) });

export const courseResources: Resource[] = generated.course.map(fix);
export const pastPaperResources: Resource[] = generated.pastPapers.map(fix);

export function chapterResources(n: number): Resource[] {
  const list = (generated.chapters as Record<string, typeof generated.course>)[`chapter-${n}`] ?? [];
  return list.map(fix);
}

export const KIND_LABEL: Record<ResourceKind, string> = {
  notes: 'Chapter Notes',
  slides: 'Lecture Slides',
  cases: 'Case Study Briefs',
  'past-questions': 'PU Past Questions & Answers',
  syllabus: 'Syllabus',
  assignment: 'Assignment',
  'past-paper': 'Past Papers',
};

export function formatBytes(b: number): string {
  return b > 1_000_000 ? `${(b / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1000))} KB`;
}
