import { useEffect, useRef, useState } from 'preact/hooks';
import type { Drill, DrillChoice, DrillEffect } from '../data/scenario-drills';

interface Props { drills: Drill[]; base: string }
const KEY = 'bhm-scenario-drills-v1';
const START: DrillEffect = { guest: 50, profit: 50, team: 50 };
const clamp = (n: number) => Math.max(0, Math.min(100, n));

function load(): Record<string, number> {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
function save(v: Record<string, number>) {
  try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage blocked: progress is optional */ }
}
const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '±0');

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div class="flex min-w-40 flex-1 items-center gap-2 text-sm">
      <span class="w-24 shrink-0">{label}</span>
      <span class="h-2.5 flex-1 overflow-hidden rounded bg-sand" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <span class={`block h-full ${value < 40 ? 'bg-ember' : 'bg-dusk'}`} style={{ width: `${value}%` }} />
      </span>
      <span class="w-8 tabular-nums">{value}</span>
    </div>
  );
}

export default function ScenarioDrills({ drills, base }: Props) {
  const [did, setDid] = useState<string | null>(null);
  const [node, setNode] = useState('a');
  const [m, setM] = useState<DrillEffect>(START);
  const [log, setLog] = useState<DrillChoice[]>([]);
  const [best, setBest] = useState<Record<string, number>>({});
  const live = useRef<HTMLDivElement>(null);

  useEffect(() => { setBest(load()); }, []);
  const d = drills.find((x) => x.id === did);
  const href = (p: string) => base.replace(/\/$/, '') + p;

  const begin = (x: Drill) => { setDid(x.id); setNode(x.start); setM(START); setLog([]); };
  const pick = (c: DrillChoice) => {
    const nm = { guest: clamp(m.guest + c.effect.guest), profit: clamp(m.profit + c.effect.profit), team: clamp(m.team + c.effect.team) };
    setM(nm); setLog([...log, c]); setNode(c.next ?? '__end');
    if (!c.next && d) {
      const overall = Math.round((nm.guest + nm.profit + nm.team) / 3);
      if (best[d.id] === undefined || overall > best[d.id]) { const b = { ...best, [d.id]: overall }; setBest(b); save(b); }
    }
    requestAnimationFrame(() => live.current?.focus());
  };

  if (!d) {
    return (
      <div class="grid gap-4 sm:grid-cols-2">
        {drills.map((x) => (
          <button type="button" class="card p-5 text-left hover:border-ember" onClick={() => begin(x)}>
            <span class="flex items-center justify-between gap-2">
              <span class="chip">{x.theme}</span>
              {best[x.id] !== undefined && <span class="text-xs font-semibold text-ember-dark">Best {best[x.id]}/100</span>}
            </span>
            <span class="mt-2 block font-serif text-lg font-semibold text-dusk">{x.title}</span>
            <span class="mt-1 block text-sm text-muted">{x.venture}</span>
          </button>
        ))}
      </div>
    );
  }

  const current = d.nodes[node];
  const last = log.at(-1);
  const overall = Math.round((m.guest + m.profit + m.team) / 3);
  const weakest = (Object.entries({ 'guest satisfaction': m.guest, profit: m.profit, 'team morale': m.team }) as [string, number][]).sort((a, b) => a[1] - b[1])[0];

  return (
    <div class="space-y-4">
      <div class="card flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
        <p class="w-full font-semibold sm:w-auto">{d.venture}</p>
        <Meter label="Guests" value={m.guest} />
        <Meter label="Profit" value={m.profit} />
        <Meter label="Team" value={m.team} />
        <button type="button" class="btn btn-ghost" onClick={() => setDid(null)}>All drills</button>
      </div>
      <div ref={live} tabIndex={-1} class="space-y-4 outline-none">
        {last && (
          <div class="card border-l-4 !border-l-ember p-4" role="status">
            <p class="text-sm"><span class="font-semibold">Consequence: </span>{last.feedback}</p>
            <p class="mt-1 text-xs text-muted">Guests {sign(last.effect.guest)} · Profit {sign(last.effect.profit)} · Team {sign(last.effect.team)} · Concept: {last.concept}</p>
          </div>
        )}
        {current ? (
          <div class="card p-5">
            <p class="eyebrow">Decision {log.length + 1}</p>
            <p class="mt-1 font-serif text-lg leading-relaxed">{current.text}</p>
            <div class="mt-4 space-y-2">
              {current.choices.map((c) => <button type="button" class="btn btn-ghost w-full !justify-start text-left !font-normal" onClick={() => pick(c)}>{c.label}</button>)}
            </div>
          </div>
        ) : (
          <div class="card p-5">
            <p class="eyebrow">Manager's debrief</p>
            <p class="mt-2 font-serif text-xl">Overall {overall}/100 · Guests {m.guest} · Profit {m.profit} · Team {m.team}</p>
            <p class="mt-2 text-sm">{overall >= 70 ? 'Strong: you balanced guests, money and people.' : overall >= 50 ? `Mixed: your weakest area was ${weakest[0]}. Replay and try the other branch.` : `Weak: ${weakest[0]} suffered most. Read the consequences again and replay.`}</p>
            <p class="mt-3 text-sm font-semibold">Concepts on your path</p>
            <ul class="mt-1 list-disc space-y-1 pl-5 text-sm">{log.map((c) => <li>{c.concept}</li>)}</ul>
            <div class="mt-4 flex flex-wrap gap-2">
              <button type="button" class="btn btn-accent" onClick={() => begin(d)}>Replay</button>
              <button type="button" class="btn btn-ghost" onClick={() => setDid(null)}>Choose another drill</button>
              <a class="btn btn-ghost" href={href(d.readMore.href)}>{d.readMore.label}</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
