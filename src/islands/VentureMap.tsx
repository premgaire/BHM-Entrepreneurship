import { useState } from 'preact/hooks';
import map from '../data/nepal-map.json';
import type { NepalCase } from '../data/cases';

interface Props {
  cases: NepalCase[];
  base: string;
  subunitTitles: Record<string, { title: string; url: string }>;
}

const zoneFill: Record<string, string> = { Himalayan: '#DCE6F2', Hilly: '#DCEBDF', Terai: '#F3EBD3' };
const zoneText: Record<string, string> = { Himalayan: '#274B7A', Hilly: '#1F4D36', Terai: '#7A5A12' };

function project(lon: number, lat: number) {
  const { lon0, lat1, c, k, pad } = map.projection;
  return { x: pad + (lon - lon0) * c * k, y: pad + (lat1 - lat) * k };
}
const npr = (n: number) => (n >= 1e7 ? `NPR ${(n / 1e7).toFixed(n % 1e7 ? 1 : 0)} crore` : `NPR ${(n / 1e5).toFixed(0)} lakh`);

export default function VentureMap({ cases, base, subunitTitles }: Props) {
  const [active, setActive] = useState<string>(cases[0].slug);
  const [zone, setZone] = useState<string>('All');
  const c = cases.find((x) => x.slug === active)!;
  const visible = cases.filter((x) => zone === 'All' || x.zone === zone);
  const href = (p: string) => base.replace(/\/$/, '') + p;

  return (
    <div class="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div class="card p-3 sm:p-4">
        <div class="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter by ecological zone">
          {['All', 'Himalayan', 'Hilly', 'Terai'].map((z) => (
            <button type="button" aria-pressed={zone === z} onClick={() => setZone(z)}
              class={`chip !px-3 !py-1.5 text-sm ${zone === z ? '!bg-dusk !text-white' : ''}`}>{z}</button>
          ))}
        </div>
        <svg viewBox={`0 0 ${map.width} ${map.height}`} class="h-auto w-full" role="img" aria-label="Map of Nepal with venture case locations">
          <defs><clipPath id="np"><path d={map.outline} /></clipPath></defs>
          <g clip-path="url(#np)">
            {Object.entries(map.zones).map(([z, d]) => (
              <path d={d} fill={zoneFill[z]} opacity={zone === 'All' || zone === z ? 1 : 0.35} />
            ))}
          </g>
          <path d={map.outline} fill="none" stroke="#1D1830" stroke-width="2" stroke-linejoin="round" />
          {visible.flatMap((cs) => cs.sites.map((s, i) => {
            const p = project(s.lon, s.lat);
            const on = cs.slug === active;
            return (
              <g key={cs.slug + i} transform={`translate(${p.x},${p.y})`} class="cursor-pointer" tabIndex={0} role="button"
                 aria-label={`${cs.venture}: ${s.name}`} aria-pressed={on}
                 onClick={() => setActive(cs.slug)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setActive(cs.slug))}>
                <circle r={on ? 17 : 12} fill={on ? '#D9541E' : '#3B2A5E'} stroke="#fff" stroke-width="3" />
                <text text-anchor="middle" dy="5" font-size={on ? 15 : 12} font-weight="700" fill="#fff">{cases.indexOf(cs) + 1}</text>
              </g>
            );
          }))}
          {Object.entries({ Himalayan: [84.2, 29.6], Hilly: [82.4, 28.3], Terai: [85.6, 26.95] }).map(([z, [lon, lat]]) => {
            const p = project(lon, lat);
            return <text x={p.x} y={p.y} font-size="20" font-weight="700" fill={zoneText[z]} opacity="0.55" text-anchor="middle">{z === 'Hilly' ? 'HILL' : z.toUpperCase()}</text>;
          })}
        </svg>
        <p class="mt-2 text-xs text-muted">{map.source}</p>
        <ul class="mt-3 grid gap-1 text-sm sm:grid-cols-2">
          {visible.map((cs) => (
            <li><button type="button" onClick={() => setActive(cs.slug)} class={`w-full rounded px-2 py-1.5 text-left hover:bg-sand ${cs.slug === active ? 'bg-ember-soft font-semibold' : ''}`}>
              <span class="mr-1.5 font-bold text-ember-dark">{cases.indexOf(cs) + 1}.</span>{cs.venture}
            </button></li>
          ))}
        </ul>
      </div>

      <article class="card p-5" aria-live="polite">
        <p class="eyebrow">Case dossier · {c.zone} zone</p>
        <h2 class="mt-1 font-serif text-2xl font-semibold leading-snug text-dusk">{c.venture}</h2>
        <p class="mt-1 text-sm text-muted">{c.tagline}</p>
        <dl class="mt-4 grid gap-3 text-sm">
          <div><dt class="font-semibold">Location & elevation</dt><dd>{c.sites.map((s) => `${s.name} (${s.elevation})`).join('; ')}</dd></div>
          <div><dt class="font-semibold">Climate</dt><dd>{c.climate}</dd></div>
          <div><dt class="font-semibold">Target guests</dt><dd>{c.guests}</dd></div>
          <div><dt class="font-semibold">Estimated start-up capital</dt><dd><span class="font-semibold text-ember-dark">{npr(c.capitalNPR)}</span>: {c.capitalNote}</dd></div>
          <div><dt class="font-semibold">Key permits and authorities</dt><dd><ul class="mt-1 list-disc space-y-0.5 pl-5">{c.permits.map((p) => <li>{p}</li>)}</ul></dd></div>
        </dl>
        <div class="mt-4 grid grid-cols-2 gap-2 text-xs">
          {([['Strengths', c.swot.s, 'bg-dusk-soft'], ['Weaknesses', c.swot.w, 'bg-sand'], ['Opportunities', c.swot.o, 'bg-[#EAF4F7]'], ['Threats', c.swot.t, 'bg-ember-soft']] as const).map(([h, items, bg]) => (
            <div class={`rounded-lg p-2.5 ${bg}`}><p class="font-bold">{h}</p><ul class="mt-1 list-disc space-y-0.5 pl-4">{items.map((i) => <li>{i}</li>)}</ul></div>
          ))}
        </div>
        <p class="mt-4 text-sm font-semibold">Analysed in the textbook</p>
        <ul class="mt-1 space-y-1 text-sm">
          {c.links.map((l) => (
            <li><a class="text-ember-dark underline" href={href(subunitTitles[l.code]?.url ?? '/')}>{l.code} {subunitTitles[l.code]?.title}</a> <span class="text-muted">: {l.angle}</span></li>
          ))}
        </ul>
        <a href={href(`/cases/${c.slug}/`)} class="btn btn-primary mt-5 w-full">Read the full case</a>
      </article>
    </div>
  );
}
