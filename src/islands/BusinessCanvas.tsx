import { useEffect, useState } from 'preact/hooks';

type Block = 'partners' | 'activities' | 'resources' | 'value' | 'relationships' | 'channels' | 'segments' | 'costs' | 'revenue';
const BLOCKS: Record<Block, { title: string; prompt: string; area: string }> = {
  partners: { title: 'Key Partners', prompt: 'Tour operators, OTAs, community forest groups, suppliers, banks, associations (HAN, TAAN)…', area: 'kp' },
  activities: { title: 'Key Activities', prompt: 'Housekeeping, F&B production, guiding, marketing, guest experience design…', area: 'ka' },
  resources: { title: 'Key Resources', prompt: 'Land and buildings, location and view, trained staff, licences, brand, recipes…', area: 'kr' },
  value: { title: 'Value Proposition', prompt: 'Why will guests choose you? What problem do you solve or what experience do you create?', area: 'vp' },
  relationships: { title: 'Guest Relationships', prompt: 'Personal service, loyalty offers, WhatsApp follow-up, reviews, community events…', area: 'cr' },
  channels: { title: 'Channels', prompt: 'Own website, Booking.com/Agoda, Instagram, travel agents, walk-ins, corporate sales…', area: 'ch' },
  segments: { title: 'Guest Segments', prompt: 'Domestic weekenders, Indian families, European trekkers, corporate retreats…', area: 'cs' },
  costs: { title: 'Cost Structure', prompt: 'Lease or loan, salaries, food cost, utilities, OTA commissions, maintenance…', area: 'co' },
  revenue: { title: 'Revenue Streams', prompt: 'Room nights, F&B, activities, packages, events; pricing by season…', area: 'rs' },
};
const ORDER: Block[] = ['segments', 'value', 'channels', 'relationships', 'revenue', 'resources', 'activities', 'partners', 'costs'];

const EXAMPLES: Record<string, { name: string; data: Record<Block, string> }> = {
  glamping: { name: 'Sky Domes glamping (Kalinchowk)', data: {
    segments: 'Young Kathmandu couples on weekends; photographers; honeymooners; international slow travellers in shoulder seasons.',
    value: 'A heated, private geodesic dome under the stars, 4 hours from Kathmandu: comfort of a hotel, the feel of camping.',
    channels: 'Instagram and TikTok reels, own booking page with eSewa/Khalti, two international adventure agencies.',
    relationships: 'Personal WhatsApp concierge, anniversary offers, photo prints, reviews follow-up.',
    revenue: 'Dome nights (NPR 14,000 peak), dinner and breakfast packages, stargazing sessions, photo shoots.',
    resources: 'Leased land with views, 10 insulated domes, solar-thermal system, trained hosts, brand.',
    activities: 'Dome maintenance, housekeeping, cooking, content creation, guest safety in snow.',
    partners: 'Landowner family, local farmers, cable-car operator, adventure agencies, rural municipality.',
    costs: 'Lease, staff, fuel and pellets, food cost, marketing, dome replacement fund, insurance.' } },
  homestay: { name: 'Community homestay cooperative', data: {
    segments: 'European and Asian cultural travellers; domestic school groups; trekkers on the route.',
    value: 'Live with a Gurung family: home-cooked meals, culture, and income that stays in the village.',
    channels: 'Community Homestay Network, trekking agencies, Facebook page, word of mouth.',
    relationships: 'Family hosting, cultural evenings, guest book, community welcome.',
    revenue: 'Room and board per night, cultural shows, cooking classes, handicraft sales.',
    resources: 'Village houses, hosts, community hall, scenery, cooperative brand.',
    activities: 'Hosting, cooking, hygiene training, rotation of guests among houses, bookkeeping.',
    partners: 'Cooperative members, NGO trainers, ward office, trekking agencies, local guides.',
    costs: 'Food, training, room upgrades, marketing, community fund contribution.' } },
};

const KEY = 'bhm-ent-canvas-v1';
const empty = () => Object.fromEntries(ORDER.map((b) => [b, ''])) as Record<Block, string>;

export default function BusinessCanvas() {
  const [title, setTitle] = useState('');
  const [student, setStudent] = useState('');
  const [data, setData] = useState<Record<Block, string>>(empty());
  const [saved, setSaved] = useState('');

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s) { setTitle(s.title || ''); setStudent(s.student || ''); setData({ ...empty(), ...s.data }); }
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify({ title, student, data })); setSaved(new Date().toLocaleTimeString()); } catch { /* ignore */ }
    }, 400);
    return () => clearTimeout(t);
  }, [title, student, data]);

  const load = (k: string) => {
    if (Object.values(data).some((v) => v.trim()) && !confirm('Replace your current canvas with the example?')) return;
    setTitle(EXAMPLES[k].name); setData(EXAMPLES[k].data);
  };
  const clear = () => { if (confirm('Clear the whole canvas?')) { setTitle(''); setData(empty()); } };

  return (
    <div>
      <div class="no-print mb-4 flex flex-wrap items-center gap-2">
        <span class="text-sm font-semibold">Load an example:</span>
        {Object.entries(EXAMPLES).map(([k, e]) => <button type="button" class="btn btn-ghost" onClick={() => load(k)}>{e.name}</button>)}
        <button type="button" class="btn btn-ghost" onClick={clear}>Clear</button>
        <button type="button" class="btn btn-accent ml-auto" onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      <div class="canvas-sheet card p-4">
        <div class="mb-3 grid gap-3 sm:grid-cols-2">
          <label class="text-sm font-semibold">Venture name
            <input class="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 font-serif text-lg" value={title} onInput={(e) => setTitle((e.target as HTMLInputElement).value)} placeholder="e.g. Himalayan Nest Eco-Lodge" />
          </label>
          <label class="text-sm font-semibold">Student name, roll no. and section
            <input class="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2" value={student} onInput={(e) => setStudent((e.target as HTMLInputElement).value)} placeholder="For PU internal evaluation" />
          </label>
        </div>
        <div class="bmc-grid">
          {ORDER.map((b) => (
            <label class={`bmc-cell bmc-${BLOCKS[b].area}`}>
              <span class="block text-xs font-bold uppercase tracking-wider text-dusk">{BLOCKS[b].title}</span>
              <textarea rows={5} class="mt-1 w-full flex-1 resize-y bg-transparent text-sm leading-snug focus:outline-none" placeholder={BLOCKS[b].prompt}
                value={data[b]} onInput={(e) => setData({ ...data, [b]: (e.target as HTMLTextAreaElement).value })} />
              <span class="print-text">{data[b]}</span>
            </label>
          ))}
        </div>
        <p class="no-print mt-2 text-xs text-muted" aria-live="polite">{saved ? `Saved on this device at ${saved}.` : 'Your work saves automatically on this device.'}</p>
        <p class="print-only mt-2 text-xs">MGT 312 Fundamentals of Entrepreneurship · Business Model Canvas (Section 7.6)</p>
      </div>
      <style>{`
        .bmc-grid { display: grid; gap: 6px; grid-template-columns: 1fr; }
        .bmc-cell { display: flex; flex-direction: column; border: 1px solid var(--color-line); border-radius: 10px; background: #fff; padding: 10px; min-height: 9rem; }
        .bmc-vp { background: var(--color-ember-soft); }
        .print-only, .print-text { display: none; }
        @media (min-width: 900px) {
          .bmc-grid { grid-template-columns: repeat(10, 1fr); grid-template-areas:
            "kp kp ka ka vp vp cr cr cs cs" "kp kp kr kr vp vp ch ch cs cs" "co co co co co rs rs rs rs rs"; }
          .bmc-kp{grid-area:kp}.bmc-ka{grid-area:ka}.bmc-kr{grid-area:kr}.bmc-vp{grid-area:vp}.bmc-cr{grid-area:cr}.bmc-ch{grid-area:ch}.bmc-cs{grid-area:cs}.bmc-co{grid-area:co}.bmc-rs{grid-area:rs}
        }
        @media print {
          @page { size: A4 landscape; margin: 10mm; }
          .print-only { display: block; }
          .canvas-sheet { border: 0; box-shadow: none; padding: 0; }
          .bmc-grid { grid-template-columns: repeat(10, 1fr); grid-template-areas:
            "kp kp ka ka vp vp cr cr cs cs" "kp kp kr kr vp vp ch ch cs cs" "co co co co co rs rs rs rs rs"; }
          .bmc-kp{grid-area:kp}.bmc-ka{grid-area:ka}.bmc-kr{grid-area:kr}.bmc-vp{grid-area:vp}.bmc-cr{grid-area:cr}.bmc-ch{grid-area:ch}.bmc-cs{grid-area:cs}.bmc-co{grid-area:co}.bmc-rs{grid-area:rs}
          .bmc-cell { min-height: 0; break-inside: avoid; }
          textarea { display: none; }
          .print-text { display: block; white-space: pre-wrap; font-size: 9pt; line-height: 1.3; margin-top: 4px; }
        }
      `}</style>
    </div>
  );
}
