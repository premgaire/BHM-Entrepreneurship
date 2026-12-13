import { useMemo, useState } from 'preact/hooks';

type PresetKey = 'glamping' | 'ski' | 'hobbit' | 'treehouse' | 'custom';
interface Inputs {
  units: number; adr: number; peakOcc: number; offOcc: number; peakMonths: number;
  fbPct: number; capex: number; fixedMonthly: number; varCost: number;
}
const PRESETS: Record<Exclude<PresetKey, 'custom'>, { label: string; note: string; v: Inputs }> = {
  glamping: { label: '10-Pod Glamping (Kalinchowk / Rara)', note: 'Sky Domes case', v: { units: 10, adr: 11000, peakOcc: 65, offOcc: 25, peakMonths: 6, fbPct: 35, capex: 35_000_000, fixedMonthly: 900_000, varCost: 2800 } },
  ski: { label: '15-Room Ski Lodge (Manang)', note: 'Snowline Manang case', v: { units: 15, adr: 20000, peakOcc: 65, offOcc: 28, peakMonths: 5, fbPct: 45, capex: 160_000_000, fixedMonthly: 2_200_000, varCost: 4000 } },
  hobbit: { label: '8-Unit Hobbit Eco-Lodge (Ghandruk)', note: 'Earthhouse case', v: { units: 8, adr: 13000, peakOcc: 70, offOcc: 35, peakMonths: 6, fbPct: 40, capex: 60_000_000, fixedMonthly: 1_050_000, varCost: 3000 } },
  treehouse: { label: '10-Unit Treehouse Retreat (Chitwan)', note: 'Canopy Nest case', v: { units: 10, adr: 12500, peakOcc: 68, offOcc: 28, peakMonths: 6, fbPct: 50, capex: 50_000_000, fixedMonthly: 1_200_000, varCost: 3200 } },
};
const FB_COST = 0.4; // F&B cost of sales, % of F&B revenue
const RAMP = [0.75, 0.9, 1]; // occupancy ramp-up in years 1-3
const ADR_GROWTH = 0.05;
const DAYS = 365;

const npr = (n: number) => {
  const a = Math.abs(n), s = n < 0 ? '−' : '';
  if (a >= 1e7) return `${s}NPR ${(a / 1e7).toFixed(2)} cr`;
  if (a >= 1e5) return `${s}NPR ${(a / 1e5).toFixed(1)} lakh`;
  return `${s}NPR ${Math.round(a).toLocaleString('en-IN')}`;
};
const axisNpr = (n: number) => (Math.abs(n) >= 1e7 ? `${(n / 1e7).toFixed(Math.abs(n) % 1e7 ? 1 : 0)} cr` : n === 0 ? "0" : `${Math.round(n / 1e5)} L`);

function model(i: Inputs, ramp = 1, adrMult = 1) {
  const offMonths = 12 - i.peakMonths;
  const occ = ((i.peakOcc * i.peakMonths + i.offOcc * offMonths) / 12 / 100) * ramp;
  const available = i.units * DAYS;
  const sold = available * occ;
  const adr = i.adr * adrMult;
  const rooms = sold * adr;
  const fb = rooms * (i.fbPct / 100);
  const revenue = rooms + fb;
  const variable = sold * i.varCost + fb * FB_COST;
  const fixed = i.fixedMonthly * 12;
  const gop = revenue - variable - fixed;
  const contributionPerNight = adr * (1 + (i.fbPct / 100) * (1 - FB_COST)) - i.varCost;
  const beOcc = contributionPerNight > 0 ? fixed / (available * contributionPerNight) : Infinity;
  return { occ, sold, rooms, fb, revenue, variable, fixed, gop, revpar: rooms / available, beOcc };
}

export default function FeasibilityCalculator() {
  const [preset, setPreset] = useState<PresetKey>('glamping');
  const [v, setV] = useState<Inputs>(PRESETS.glamping.v);
  const set = (k: keyof Inputs) => (e: Event) => { setPreset('custom'); setV({ ...v, [k]: Number((e.target as HTMLInputElement).value) || 0 }); };
  const choose = (p: PresetKey) => { setPreset(p); if (p !== 'custom') setV(PRESETS[p].v); };

  const steady = useMemo(() => model(v), [v]);
  const years = useMemo(() => RAMP.map((r, y) => model(v, r, Math.pow(1 + ADR_GROWTH, y))), [v]);
  const flows = [-v.capex, ...years.map((y) => y.gop)];
  const cumulative = flows.reduce<number[]>((a, f) => [...a, (a.at(-1) ?? 0) + f], []);
  const payback = steady.gop > 0 ? v.capex / steady.gop : Infinity;

  const fields: Array<[keyof Inputs, string, string, number]> = [
    ['units', 'Number of units (rooms / pods)', '', 1], ['adr', 'Average daily rate (ADR)', 'NPR', 500],
    ['peakOcc', 'Peak-season occupancy', '%', 1], ['offOcc', 'Off-season occupancy', '%', 1],
    ['peakMonths', 'Peak-season months per year', 'months', 1], ['fbPct', 'F&B revenue (% of room revenue)', '%', 1],
    ['capex', 'Initial CAPEX', 'NPR', 100000], ['fixedMonthly', 'Monthly fixed costs (staff, lease, utilities)', 'NPR', 10000],
    ['varCost', 'Variable cost per occupied room-night', 'NPR', 100],
  ];

  return (
    <div class="grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <form class="card space-y-4 p-5" onSubmit={(e) => e.preventDefault()}>
        <label class="block text-sm font-semibold">Property type preset
          <select class="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5" value={preset} onChange={(e) => choose((e.target as HTMLSelectElement).value as PresetKey)}>
            {Object.entries(PRESETS).map(([k, p]) => <option value={k}>{p.label}</option>)}
            <option value="custom">Custom</option>
          </select>
        </label>
        {preset !== 'custom' && <p class="text-xs text-muted">Figures follow the illustrative {PRESETS[preset].note}. Change any input to make it your own.</p>}
        {fields.map(([k, label, unit, step]) => (
          <label class="block text-sm">
            <span class="font-medium">{label}</span>
            <span class="mt-1 flex items-center gap-2">
              <input type="number" inputMode="numeric" min={0} max={k.endsWith('Occ') ? 100 : k === 'peakMonths' ? 12 : undefined} step={step}
                class="w-full rounded-lg border border-line bg-white px-3 py-2 tabular-nums" value={v[k]} onInput={set(k)} />
              {unit && <span class="w-14 text-xs text-muted">{unit}</span>}
            </span>
          </label>
        ))}
        <p class="text-xs text-muted">Assumptions: F&B cost of sales {FB_COST * 100}% of F&B revenue; year-1 and year-2 occupancy at {RAMP[0] * 100}% and {RAMP[1] * 100}% of steady state; ADR grows {ADR_GROWTH * 100}% a year. Pre-tax, before interest and depreciation.</p>
      </form>

      <div class="space-y-6">
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Annual revenue" value={npr(steady.revenue)} sub={`Rooms ${npr(steady.rooms)} + F&B ${npr(steady.fb)}`} />
          <Stat label="RevPAR" value={npr(steady.revpar)} sub={`Avg occupancy ${(steady.occ * 100).toFixed(0)}%`} />
          <Stat label="Gross operating profit" value={npr(steady.gop)} sub={`GOP margin ${steady.revenue ? ((steady.gop / steady.revenue) * 100).toFixed(0) : 0}%`} tone={steady.gop < 0 ? 'bad' : 'good'} />
          <Stat label="Break-even occupancy" value={Number.isFinite(steady.beOcc) ? `${(steady.beOcc * 100).toFixed(0)}%` : 'Not reachable'} sub={steady.beOcc > 1 ? 'Above 100%: costs too high for this ADR' : 'Of available room-nights'} tone={steady.beOcc > steady.occ ? 'bad' : 'good'} />
          <Stat label="Payback period" value={Number.isFinite(payback) ? `${payback.toFixed(1)} years` : 'Never at this GOP'} sub="CAPEX ÷ steady-state GOP" tone={payback > 10 ? 'bad' : 'good'} />
          <Stat label="Room-nights sold" value={Math.round(steady.sold).toLocaleString('en-IN')} sub={`of ${(v.units * DAYS).toLocaleString('en-IN')} available`} />
        </div>
        <CashChart flows={flows} cumulative={cumulative} />
        <p class="text-sm text-muted">Use this to test the financial plan in Section 7.4 and the risk discussion in 3.4: try halving off-season occupancy, or raising staff costs by 20%, and watch break-even and payback move.</p>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'good' | 'bad' }) {
  return (
    <div class="card p-4">
      <p class="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      <p class="mt-1 font-serif text-xl font-semibold tabular-nums text-ink">{value}</p>
      {sub && <p class={`mt-0.5 text-xs ${tone === 'bad' ? 'text-ember-dark' : 'text-muted'}`}>{tone === 'bad' && '▲ '}{sub}</p>}
    </div>
  );
}

const BAR = '#5B3F8C', LINE = '#D9541E', GRID = '#E6DBE3', TEXT = '#5E5770';

function CashChart({ flows, cumulative }: { flows: number[]; cumulative: number[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 300, L = 64, R = 20, T = 20, B = 36;
  const all = [...flows, ...cumulative, 0];
  const rawMin = Math.min(...all), rawMax = Math.max(...all);
  const step = niceStep((rawMax - rawMin) / 4);
  const min = Math.floor(rawMin / step) * step, max = Math.ceil(rawMax / step) * step;
  const y = (n: number) => T + ((max - n) / (max - min || 1)) * (H - T - B);
  const band = (W - L - R) / flows.length;
  const x = (i: number) => L + band * i + band / 2;
  const ticks: number[] = [];
  for (let t = min; t <= max + 1; t += step) ticks.push(t);
  const labels = ['Year 0', 'Year 1', 'Year 2', 'Year 3'];
  const bw = 24;

  return (
    <figure class="card p-4">
      <figcaption class="flex flex-wrap items-baseline justify-between gap-2">
        <span class="font-semibold">3-year cash flow</span>
        <span class="flex gap-4 text-xs text-muted">
          <span class="flex items-center gap-1.5"><span class="inline-block h-3 w-3 rounded-sm" style={{ background: BAR }} />Net cash for the year</span>
          <span class="flex items-center gap-1.5"><span class="inline-block h-0.5 w-4" style={{ background: LINE }} /><span class="-ml-2.5 inline-block h-2 w-2 rounded-full" style={{ background: LINE }} />Cumulative cash</span>
        </span>
      </figcaption>
      <div class="relative mt-2">
        <svg viewBox={`0 0 ${W} ${H}`} class="h-auto w-full" role="img" aria-label={`Cash flow: ${flows.map((f, i) => `${labels[i]} ${npr(f)}`).join(', ')}. Cumulative at year 3: ${npr(cumulative[3])}.`}>
          {ticks.map((t) => (
            <g>
              <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={t === 0 ? '#A79EB5' : GRID} stroke-width="1" />
              <text x={L - 8} y={y(t) + 4} text-anchor="end" font-size="11" fill={TEXT}>{axisNpr(t)}</text>
            </g>
          ))}
          {flows.map((f, i) => {
            const top = Math.min(y(f), y(0)), h = Math.max(1, Math.abs(y(f) - y(0)));
            const r = Math.min(4, h);
            const x0 = x(i) - bw / 2;
            // 4px rounded data end, square at the baseline
            const d = f >= 0
              ? `M${x0},${top + h} V${top + r} Q${x0},${top} ${x0 + r},${top} H${x0 + bw - r} Q${x0 + bw},${top} ${x0 + bw},${top + r} V${top + h} Z`
              : `M${x0},${top} V${top + h - r} Q${x0},${top + h} ${x0 + r},${top + h} H${x0 + bw - r} Q${x0 + bw},${top + h} ${x0 + bw},${top + h - r} V${top} Z`;
            return <path d={d} fill={BAR} opacity={hover === null || hover === i ? 1 : 0.45} />;
          })}
          <polyline points={cumulative.map((c, i) => `${x(i)},${y(c)}`).join(' ')} fill="none" stroke={LINE} stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
          {cumulative.map((c, i) => <circle cx={x(i)} cy={y(c)} r={hover === i ? 6 : 4.5} fill={LINE} stroke="#fff" stroke-width="2" />)}
          <text x={x(3) + 10} y={y(cumulative[3]) - 8} text-anchor="end" font-size="12" font-weight="600" fill="#1D1830">{npr(cumulative[3])}</text>
          {labels.map((l, i) => <text x={x(i)} y={H - 12} text-anchor="middle" font-size="12" fill={TEXT}>{l}</text>)}
          {flows.map((_, i) => (
            <rect x={L + band * i} y={T} width={band} height={H - T - B} fill="transparent"
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0} />
          ))}
        </svg>
        {hover !== null && (
          <div class="pointer-events-none absolute top-2 rounded-lg border border-line bg-white px-3 py-2 text-xs shadow-md"
               style={{ left: `${(x(hover) / W) * 100}%`, transform: hover > 1 ? 'translateX(-105%)' : 'translateX(5%)' }}>
            <p class="font-semibold">{labels[hover]}</p>
            <p>Net cash: <span class="tabular-nums">{npr(flows[hover])}</span></p>
            <p>Cumulative: <span class="tabular-nums">{npr(cumulative[hover])}</span></p>
          </div>
        )}
      </div>
      <details class="mt-3 text-sm">
        <summary class="cursor-pointer text-muted">Show as table</summary>
        <table class="mt-2 w-full text-left tabular-nums">
          <thead><tr class="border-b border-line"><th class="py-1">Year</th><th>Net cash</th><th>Cumulative</th></tr></thead>
          <tbody>{flows.map((f, i) => <tr class="border-b border-line/60"><td class="py-1">{labels[i]}</td><td>{npr(f)}</td><td>{npr(cumulative[i])}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

function niceStep(raw: number): number {
  if (raw <= 0) return 1e6;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}
