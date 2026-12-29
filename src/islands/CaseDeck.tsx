import { useEffect, useRef, useState } from 'preact/hooks';
import type { DeckCase, DeckOption } from '../data/casedeck';

interface Props { cases: DeckCase[]; base: string }
const KEY = 'bhm-casedeck-best-v1';
const LIMIT = 120; // seconds: a two-minute drill

function load(): Record<string, number> {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
function save(v: Record<string, number>) {
  try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage full or blocked: progress is optional */ }
}
const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function CaseDeck({ cases, base }: Props) {
  const [best, setBest] = useState<Record<string, number>>({});
  const [cid, setCid] = useState<string | null>(null);
  const [qi, setQi] = useState(0);
  const [order, setOrder] = useState<DeckOption[][]>([]);
  const [picked, setPicked] = useState<(DeckOption | null)[]>([]);
  const [left, setLeft] = useState(LIMIT);
  const timer = useRef<number | undefined>(undefined);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { setBest(load()); }, []);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const c = cases.find((x) => x.id === cid);
  const href = (p: string) => base.replace(/\/$/, '') + p;

  const start = (x: DeckCase) => {
    setCid(x.id); setQi(0); setLeft(LIMIT);
    setOrder(x.questions.map((q) => shuffle(q.options)));
    setPicked(x.questions.map(() => null));
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    requestAnimationFrame(() => heading.current?.focus());
  };
  const back = () => { window.clearInterval(timer.current); setCid(null); };

  if (!c) {
    return (
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((x) => (
          <button type="button" class="card p-5 text-left hover:border-ember" onClick={() => start(x)}>
            <span class="flex items-center justify-between gap-2">
              <span class="chip">{x.tag}</span>
              {best[x.id] !== undefined && <span class="text-xs font-semibold text-ember-dark">Best {best[x.id]}/{x.questions.length * 2}</span>}
            </span>
            <span class="mt-2 block font-serif text-lg font-semibold text-dusk">{x.title}</span>
            <span class="mt-1 block text-sm text-muted">{x.setting}</span>
          </button>
        ))}
      </div>
    );
  }

  const total = c.questions.length;
  const done = qi >= total;
  const score = picked.reduce((n, p) => n + (p?.score ?? 0), 0);
  const max = total * 2;

  const choose = (o: DeckOption) => {
    if (picked[qi]) return;
    const next = picked.slice(); next[qi] = o; setPicked(next);
    if (qi === total - 1) {
      window.clearInterval(timer.current);
      const s = next.reduce((n, p) => n + (p?.score ?? 0), 0);
      if (best[c.id] === undefined || s > best[c.id]) { const b = { ...best, [c.id]: s }; setBest(b); save(b); }
    }
  };

  const q = c.questions[Math.min(qi, total - 1)];
  const p = picked[Math.min(qi, total - 1)];

  return (
    <div class="space-y-4">
      <div class="card flex flex-wrap items-center gap-3 p-4">
        <span class="chip">{c.tag}</span>
        <p class="font-semibold">{c.setting}</p>
        <p class={`ml-auto text-sm tabular-nums ${left === 0 ? 'font-semibold text-ember-dark' : 'text-muted'}`} aria-live="off">
          {left === 0 ? 'Time is up: finish anyway' : `⏱ ${mmss(left)}`}
        </p>
        <button type="button" class="btn btn-ghost" onClick={back}>All cases</button>
      </div>

      <div class="card p-5">
        <h2 ref={heading} tabIndex={-1} class="font-serif text-2xl font-semibold text-dusk outline-none">{c.title}</h2>
        <p class="mt-2 leading-relaxed">{c.brief}</p>
        <ul class="mt-3 flex flex-wrap gap-2">{c.facts.map((f) => <li class="chip !bg-dusk-soft">{f}</li>)}</ul>
      </div>

      {!done ? (
        <div class="card p-5">
          <p class="eyebrow">Decision {qi + 1} of {total}</p>
          <p class="mt-1 font-serif text-lg font-semibold">{q.q}</p>
          <div class="mt-4 space-y-2" role="group" aria-label={`Options for decision ${qi + 1}`}>
            {order[qi]?.map((o) => {
              const mine = p === o;
              const tone = !p ? '' : o.score === 2 ? '!border-[#2F7A4F] !bg-[#E6F3EA]' : mine ? '!border-ember !bg-ember-soft' : 'opacity-70';
              return (
                <button type="button" class={`btn btn-ghost w-full !justify-start text-left !font-normal ${tone}`} disabled={!!p} aria-pressed={mine} onClick={() => choose(o)}>
                  {o.t}
                </button>
              );
            })}
          </div>
          {p && (
            <div class="mt-4 rounded-lg border-l-4 border-ember bg-cream p-4" role="status">
              <p class="text-sm font-semibold">{p.score === 2 ? 'Best practice (+2)' : p.score === 1 ? 'Defensible, but there is a stronger option (+1)' : 'Poor choice (0)'}</p>
              <p class="mt-1 text-sm">{p.why}</p>
              {p.score < 2 && <p class="mt-2 text-sm text-muted"><span class="font-semibold">Stronger: </span>{q.options.find((o) => o.score === 2)?.why}</p>}
              <button type="button" class="btn btn-primary mt-3" onClick={() => setQi(qi + 1)}>{qi === total - 1 ? 'See result' : 'Next decision →'}</button>
            </div>
          )}
        </div>
      ) : (
        <div class="card p-5" role="status">
          <p class="eyebrow">Case complete</p>
          <p class="mt-2 font-serif text-2xl">Score {score}/{max}{LIMIT - left > 0 && ` in ${mmss(LIMIT - left)}`}</p>
          <p class="mt-2 text-sm">{score === max ? 'Excellent: every decision matched best practice.' : score >= max - 2 ? 'Good: one decision could be stronger. Read the feedback and try again.' : 'Keep practising: replay the case and compare the reasons.'}</p>
          <p class="mt-2 text-sm text-muted">Concept: {c.concept}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <button type="button" class="btn btn-accent" onClick={() => start(c)}>Replay</button>
            <button type="button" class="btn btn-ghost" onClick={back}>Choose another case</button>
            <a class="btn btn-ghost" href={href(c.readMore.href)}>{c.readMore.label}</a>
          </div>
        </div>
      )}
    </div>
  );
}
