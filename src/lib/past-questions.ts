import data from '../data/past-questions.json';

export interface PastQuestion {
  p: string;
  n: string;
  ch: number;
  su: string[];
  q: string;
  a: string[];
  case?: boolean;
}
export const pastQuestions = data.questions as PastQuestion[];
export const papers = data.papers;
export const paperCases = data.cases as Record<string, { title: string; text: string }>;
export const pqSource = data.source;

export function paperName(id: string): string {
  const p = papers.find((x) => x.id === id);
  return p ? `${p.semester} ${p.year}` : id;
}
export function marksFor(n: string): number {
  const num = parseInt(n, 10);
  return num <= 10 ? 2 : num <= 17 ? 10 : 20;
}
export function questionsForSubunit(code: string): PastQuestion[] {
  return pastQuestions.filter((q) => q.su.includes(code));
}
export function questionsForChapter(ch: number): PastQuestion[] {
  return pastQuestions.filter((q) => q.ch === ch);
}
