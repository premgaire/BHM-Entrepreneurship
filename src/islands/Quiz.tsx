import { useEffect, useMemo, useState } from 'preact/hooks';

export interface QuizQuestion {
  id: string;
  subunit: string | null;
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}
interface Props {
  chapter: number;
  title: string;
  questions: QuizQuestion[];
  subunits: Record<string, { title: string; url: string }>;
  base: string;
}
interface Item { q: QuizQuestion; order: number[] } // order[i] = original option index shown at position i
type Mode = 'study' | 'exam';
const LETTERS = ['A', 'B', 'C', 'D'];
const SECONDS_PER_Q = 60;

function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function Quiz({ chapter, title, questions, subunits, base }: Props) {
  const [stage, setStage] = useState<'setup' | 'run' | 'done'>('setup');
  const [mode, setMode] = useState<Mode>('study');
  const [count, setCount] = useState(20);
  const [items, setItems] = useState<Item[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const storeKey = `bhm-ent-quiz-best-${chapter}`;
  const href = (p: string) => base.replace(/\/$/, '') + p;

  useEffect(() => {
    const v = localStorage.getItem(storeKey);
    if (v) setBest(Number(v));
  }, []);

  const start = () => {
    const picked = shuffle(questions).slice(0, Math.min(count, questions.length));
    setItems(picked.map((q) => ({ q, order: shuffle([0, 1, 2, 3]) })));
    setAnswers(picked.map(() => null));
    setIdx(0);
    setLeft(picked.length * SECONDS_PER_Q);
    setStage('run');
  };

  const finish = () => {
    setStage('done');
    const score = items.reduce((n, it, i) => n + (answers[i] !== null && it.order[answers[i]!] === it.q.answer ? 1 : 0), 0);
    const pct = Math.round((score / items.length) * 100);
    if (best === null || pct > best) {
      localStorage.setItem(storeKey, String(pct));
      setBest(pct);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (stage !== 'run' || mode !== 'exam') return;
    if (left <= 0) { finish(); return; }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [stage, mode, left]);

  const results = useMemo(() => {
    const correct = items.map((it, i) => answers[i] !== null && it.order[answers[i]!] === it.q.answer);
    const bySub: Record<string, { right: number; total: number }> = {};
    items.forEach((it, i) => {
      const k = it.q.subunit ?? `ch${chapter}`;
      bySub[k] ??= { right: 0, total: 0 };
      bySub[k].total++;
      if (correct[i]) bySub[k].right++;
    });
    return { correct, score: correct.filter(Boolean).length, bySub };
  }, [items, answers, stage]);

  if (stage === 'setup') {
    return (
      <div class="card p-6">
        <h2 class="font-serif text-2xl font-semibold text-dusk">Chapter {chapter} quiz: {title}</h2>
        <p class="mt-1 text-sm text-muted">{questions.length} questions in the pool. Each attempt draws a fresh random set and shuffles the answer choices.{best !== null && ` Your best score: ${best}%.`}</p>
        <fieldset class="mt-6">
          <legend class="text-sm font-semibold">Mode</legend>
          <div class="mt-2 grid gap-2 sm:grid-cols-2">
            {([['study', 'Study mode', 'Instant feedback and an explanation after every question.'], ['exam', 'Exam simulation', `Timer (${SECONDS_PER_Q}s per question), no feedback until you submit.`]] as const).map(([m, h, d]) => (
              <label class={`card cursor-pointer p-4 ${mode === m ? '!border-dusk ring-2 ring-dusk/30' : ''}`}>
                <input type="radio" name="mode" class="sr-only" checked={mode === m} onChange={() => setMode(m)} />
                <span class="block font-semibold">{h}</span><span class="block text-sm text-muted">{d}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset class="mt-5">
          <legend class="text-sm font-semibold">Number of questions</legend>
          <div class="mt-2 flex gap-2">
            {[20, 25, 30].map((n) => (
              <label class={`btn btn-ghost cursor-pointer ${count === n ? '!border-dusk !bg-dusk-soft' : ''}`}>
                <input type="radio" name="count" class="sr-only" checked={count === n} onChange={() => setCount(n)} />{n}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="button" class="btn btn-accent mt-6" onClick={start}>Start quiz</button>
      </div>
    );
  }

  if (stage === 'done') {
    const pct = Math.round((results.score / items.length) * 100);
    return (
      <div class="space-y-6">
        <div class="card p-6 text-center">
          <p class="eyebrow">{mode === 'exam' ? 'Exam simulation' : 'Study mode'} · scorecard</p>
          <p class="mt-2 font-serif text-5xl font-semibold text-dusk">{results.score}/{items.length}</p>
          <p class="mt-1 text-lg">{pct}% {pct >= 80 ? '· Excellent' : pct >= 45 ? '· Pass standard (PU 45%)' : '· Below the PU pass mark: revise and retry'}</p>
          <div class="mt-4 flex flex-wrap justify-center gap-2">
            <button type="button" class="btn btn-accent" onClick={start}>New random set</button>
            <button type="button" class="btn btn-ghost" onClick={() => setStage('setup')}>Change settings</button>
          </div>
        </div>
        <div class="card p-5">
          <h3 class="font-semibold">Where to revise</h3>
          <ul class="mt-3 space-y-2 text-sm">
            {Object.entries(results.bySub).sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total).map(([k, v]) => (
              <li class="flex items-center gap-3">
                <span class="w-12 tabular-nums">{v.right}/{v.total}</span>
                <span class="h-2 w-24 overflow-hidden rounded bg-sand"><span class="block h-full bg-dusk" style={{ width: `${(v.right / v.total) * 100}%` }} /></span>
                {subunits[k] ? <a class="text-ember-dark underline" href={href(subunits[k].url)}>{k} {subunits[k].title}</a> : <span>Chapter {chapter} terms</span>}
              </li>
            ))}
          </ul>
        </div>
        <div class="space-y-3">
          <h3 class="font-semibold">Review your answers</h3>
          {items.map((it, i) => <QuestionCard it={it} i={i} total={items.length} chosen={answers[i]} reveal subunits={subunits} href={href} />)}
        </div>
      </div>
    );
  }

  const it = items[idx];
  const chosen = answers[idx];
  const answered = answers.filter((a) => a !== null).length;
  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  return (
    <div>
      <div class="sticky top-16 z-10 -mx-1 mb-4 flex items-center gap-3 bg-cream/95 px-1 py-2 backdrop-blur">
        <span class="text-sm font-semibold">Question {idx + 1} of {items.length}</span>
        <span class="h-2 flex-1 overflow-hidden rounded bg-sand"><span class="block h-full bg-ember transition-all" style={{ width: `${(answered / items.length) * 100}%` }} /></span>
        {mode === 'exam' && <span class={`chip tabular-nums ${left < 60 ? '!bg-ember-dark !text-white' : ''}`} role="timer" aria-label="Time left">{mm}:{ss}</span>}
      </div>
      <QuestionCard it={it} i={idx} total={items.length} chosen={chosen} reveal={mode === 'study' && chosen !== null} subunits={subunits} href={href}
        onChoose={(pos) => {
          if (mode === 'study' && chosen !== null) return;
          const a = answers.slice(); a[idx] = pos; setAnswers(a);
        }} />
      <div class="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" class="btn btn-ghost" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← Previous</button>
        {idx < items.length - 1
          ? <button type="button" class="btn btn-primary" onClick={() => setIdx(idx + 1)} disabled={mode === 'study' && chosen === null}>Next →</button>
          : <button type="button" class="btn btn-accent" onClick={finish}>{mode === 'exam' ? 'Submit exam' : 'See results'}</button>}
        {mode === 'exam' && idx < items.length - 1 && <button type="button" class="btn btn-ghost ml-auto" onClick={() => { if (confirm(`Submit now? ${items.length - answered} unanswered.`)) finish(); }}>Submit early</button>}
      </div>
      {mode === 'exam' && (
        <nav aria-label="Jump to question" class="mt-6 flex flex-wrap gap-1.5">
          {items.map((_, i) => (
            <button type="button" onClick={() => setIdx(i)} aria-label={`Question ${i + 1}${answers[i] !== null ? ', answered' : ''}`}
              class={`h-9 w-9 rounded text-sm font-semibold ${i === idx ? 'bg-dusk text-white' : answers[i] !== null ? 'bg-dusk-soft text-dusk' : 'bg-sand'}`}>{i + 1}</button>
          ))}
        </nav>
      )}
    </div>
  );
}

function QuestionCard({ it, i, total, chosen, reveal, onChoose, subunits, href }: {
  it: Item; i: number; total: number; chosen: number | null; reveal: boolean;
  onChoose?: (pos: number) => void; subunits: Props['subunits']; href: (p: string) => string;
}) {
  const correctPos = it.order.indexOf(it.q.answer);
  const [stem, ...rest] = it.q.q.split('\n');
  return (
    <div class="card p-5">
      <p class="text-xs font-semibold uppercase tracking-wider text-muted">Question {i + 1} / {total}{it.q.subunit ? ` · ${it.q.subunit}` : ''}</p>
      <p class="mt-2 font-serif text-lg leading-snug">{stem}</p>
      {rest.length > 0 && <p class="mt-2 rounded-md bg-sand px-3 py-2 font-serif">{rest.join(' ')}</p>}
      <ul class="mt-4 space-y-2" role="radiogroup">
        {it.order.map((orig, pos) => {
          const isChosen = chosen === pos;
          const state = reveal ? (pos === correctPos ? 'right' : isChosen ? 'wrong' : 'idle') : isChosen ? 'chosen' : 'idle';
          const cls = { right: 'border-dusk bg-dusk-soft', wrong: 'border-ember bg-ember-soft', chosen: 'border-dusk ring-2 ring-dusk/30', idle: 'border-line hover:bg-sand' }[state];
          return (
            <li>
              <button type="button" role="radio" aria-checked={isChosen} disabled={!onChoose || reveal} onClick={() => onChoose?.(pos)}
                class={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left min-h-11 ${cls}`}>
                <span class="font-bold text-ember-dark">{LETTERS[pos]}</span>
                <span class="flex-1">{it.q.options[orig]}</span>
                {reveal && pos === correctPos && <span aria-label="correct answer">✓</span>}
                {reveal && isChosen && pos !== correctPos && <span aria-label="your answer, incorrect">✗</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {reveal && (
        <div class="mt-4 rounded-lg bg-cream p-3 text-sm" role="status">
          <p class="font-semibold">{chosen === correctPos ? 'Correct.' : chosen === null ? `Not answered. Answer: ${LETTERS[correctPos]}.` : `Incorrect. Answer: ${LETTERS[correctPos]}.`}</p>
          <p class="mt-1">{it.q.explanation}</p>
          {it.q.subunit && subunits[it.q.subunit] && <a class="mt-1 inline-block font-semibold text-ember-dark underline" href={href(subunits[it.q.subunit].url)}>Revise {it.q.subunit} {subunits[it.q.subunit].title} →</a>}
        </div>
      )}
    </div>
  );
}
