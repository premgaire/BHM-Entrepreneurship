import { useState } from 'preact/hooks';

interface Choice { label: string; cash: number; rep: number; feedback: string; next?: string; concept: string }
interface Node { text: string; choices: Choice[] }
interface Scenario { id: string; title: string; venture: string; chapter: number; start: string; cash0: number; nodes: Record<string, Node> }

const SCENARIOS: Scenario[] = [
  {
    id: 'landslide', title: 'Monsoon landslide at a hillside lodge', venture: 'Earthhouse Eco-Lodge, Ghandruk', chapter: 3, start: 'a', cash0: 4_000_000,
    nodes: {
      a: { text: 'It is late July. A landslide has blocked the road below Ghandruk for at least ten days. Twelve guests are booked for next week, including a European group of eight. Your cash reserve is NPR 40 lakh. What do you do first?', choices: [
        { label: 'Call every guest now, offer free date changes or a full refund', cash: -350_000, rep: 15, next: 'b', feedback: 'Refunds hurt cash, but honest early contact protects reviews and future bookings.', concept: '3.4 managing the liability of newness: reputation is a key risk in hospitality' },
        { label: 'Say nothing yet and hope the road reopens', cash: 0, rep: -25, next: 'b', feedback: 'Two guests arrive stranded at Nayapul and post angry reviews. Silence is the most expensive option.', concept: '1.3 ethical duties to guests' },
        { label: 'Arrange porters and a jeep relay around the slide for guests who still want to come', cash: -180_000, rep: 10, next: 'b', feedback: 'Six guests come and love the adventure; the cost is real but you keep revenue and goodwill.', concept: '3.5 experience-based differentiation' },
      ] },
      b: { text: 'The road reopens. Your insurer says the policy covers property damage but not lost business. Two staff ask for leave to repair their own homes. Next step?', choices: [
        { label: 'Give paid leave and lend each NPR 50,000 against future salary', cash: -100_000, rep: 12, feedback: 'Loyalty rises; both return before the autumn peak. Staff are your hardest resource to replace in the hills.', concept: '1.3 responsibilities to employees' },
        { label: 'Refuse leave: the autumn season is coming', cash: 0, rep: -15, feedback: 'One quits. Recruiting and training a replacement costs more than the leave would have.', concept: '2.5 culture and retention' },
        { label: 'Buy business-interruption cover and build a monsoon reserve fund for next year', cash: -120_000, rep: 5, feedback: 'A sound risk reduction step: you convert an unpredictable loss into a known cost.', concept: '3.4 insurance and contingency planning' },
      ] },
    },
  },
  {
    id: 'loan', title: 'Negotiating a start-up loan with a Nepali bank', venture: 'Sky Domes Glamping', chapter: 7, start: 'a', cash0: 6_000_000,
    nodes: {
      a: { text: 'You need NPR 1.5 crore more to build ten domes. The bank manager likes the idea but asks for collateral worth 150% of the loan. You own no land. What is your approach?', choices: [
        { label: 'Apply for the government concessional start-up loan scheme for part of the amount, using the business plan as the main evidence', cash: 2_000_000, rep: 5, next: 'b', feedback: 'Concessional schemes lend smaller amounts at low interest against a project, but they need a strong, well-documented plan.', concept: '7.3 significance of a business plan for lenders' },
        { label: 'Ask your parents to mortgage the family house', cash: 15_000_000, rep: 0, next: 'b', feedback: 'You get the money fast, but the family carries the risk. Think about Jim Boothe in the PU 2021 case.', concept: '2.1 resisting factors in the entrepreneurial decision' },
        { label: 'Start with four domes funded by savings and pre-sold weekend packages', cash: 1_200_000, rep: 8, next: 'b', feedback: 'Staged commitment: smaller, slower, but proven demand will make the bank more willing next year.', concept: '3.4 staged commitment' },
      ] },
      b: { text: 'The bank asks for three-year projections. Your draft assumes 85% occupancy every month. What do you submit?', choices: [
        { label: 'Keep 85%: it shows ambition', cash: 0, rep: -20, feedback: 'The credit officer marks the plan "unrealistic" and the file stalls. Unrealistic projections are a classic reason plans fail.', concept: '7.5 reasons for failing a business plan' },
        { label: 'Use seasonal occupancy (75% peak, 35% off-season) with a downside case', cash: 0, rep: 15, feedback: 'Credible numbers and a sensitivity test build trust. Try your figures in the feasibility calculator.', concept: '7.4 financial plan' },
      ] },
    },
  },
  {
    id: 'staff', title: 'Keeping seasonal staff in Manang', venture: 'Snowline Manang Ski Lodge', chapter: 2, start: 'a', cash0: 8_000_000,
    nodes: {
      a: { text: 'Your trained ski-season staff leave every March for trekking jobs or Gulf contracts, and each December you start from zero. Training costs NPR 60,000 per person. What do you try?', choices: [
        { label: 'Offer year-round contracts by adding spring and autumn trekking packages', cash: -900_000, rep: 12, next: 'b', feedback: 'Payroll rises, but you keep skills and can sell more seasons. This links staffing to your three-season strategy.', concept: '3.4 diversifying revenue streams' },
        { label: 'Pay an end-of-season retention bonus to anyone who returns next winter', cash: -400_000, rep: 8, next: 'b', feedback: 'A cheaper middle path. Most return, because the bonus is only paid when they do.', concept: '2.5 rewards in an entrepreneurial culture' },
        { label: 'Hire new seasonal staff each year as cheaply as possible', cash: 0, rep: -15, next: 'b', feedback: 'Service quality varies and reviews mention untrained instructors. Safety risk rises on the slopes.', concept: '1.3 responsibilities to guests' },
      ] },
      b: { text: 'Your best instructor, Dolma, proposes running a beginners\' ski school for Nepali children as her own project inside the lodge. How do you respond?', choices: [
        { label: 'Back her with equipment and a share of profits', cash: -250_000, rep: 15, feedback: 'You have created an intrapreneur. The school builds a domestic market for the future and keeps Dolma.', concept: '2.5 corporate entrepreneurship' },
        { label: 'Say no: focus on paying guests', cash: 0, rep: -5, feedback: 'Dolma leaves to start the school in Kalinchowk, and becomes your competitor.', concept: '2.5 the cost of ignoring intrapreneurs' },
      ] },
    },
  },
  {
    id: 'shark', title: 'Shark Tank Nepal: pitching a brewpub brand', venture: 'Thermal & Hops, Pokhara', chapter: 5, start: 'a', cash0: 3_000_000,
    nodes: {
      a: { text: 'On a televised investor show you ask for NPR 2 crore for 15% of Thermal & Hops to open in Qatar. An investor offers the full amount for 35%, plus control of international expansion. Your move?', choices: [
        { label: 'Accept: speed matters more than control', cash: 20_000_000, rep: 0, next: 'b', feedback: 'You have the money, but the investor now decides how and where the brand goes global.', concept: '5.6 control in equity entry modes' },
        { label: 'Counter: 20% equity, and a licensing deal for Qatar where you keep the recipe and brand standards', cash: 20_000_000, rep: 10, next: 'b', feedback: 'The investor agrees at 22%. Licensing limits your risk abroad while keeping control of what makes the brand valuable.', concept: '5.6 licensing versus joint venture' },
        { label: 'Walk away and export bottled beer to the Gulf instead', cash: 0, rep: 5, next: 'b', feedback: 'Exporting is low-risk, but alcohol import rules and costs in the Gulf are a major barrier.', concept: '5.7 barriers to international trade' },
      ] },
      b: { text: 'Before signing, your lawyer asks what protects the brand and the famous ginger-lemongrass recipe abroad.', choices: [
        { label: 'Register the trademark in Nepal and the target country; keep the recipe a trade secret under NDAs', cash: -300_000, rep: 15, feedback: 'Correct: trademarks are territorial, and a recipe is usually best protected as a trade secret.', concept: '6.4 trademarks and 6.6 trade secrets' },
        { label: 'Patent the recipe', cash: -500_000, rep: -5, feedback: 'A patent would publish the recipe and probably fail the inventive-step test. A trade secret is better here.', concept: '6.3 criteria for patentability' },
      ] },
    },
  },
];

const npr = (n: number) => `${n < 0 ? '−' : ''}NPR ${(Math.abs(n) / 1e5).toFixed(1)} lakh`;

export default function PitchSimulator({ base }: { base: string }) {
  const [sid, setSid] = useState<string | null>(null);
  const [node, setNode] = useState('a');
  const [cash, setCash] = useState(0);
  const [rep, setRep] = useState(60);
  const [log, setLog] = useState<Choice[]>([]);
  const s = SCENARIOS.find((x) => x.id === sid);

  const begin = (x: Scenario) => { setSid(x.id); setNode(x.start); setCash(x.cash0); setRep(60); setLog([]); };
  const pick = (c: Choice) => {
    setCash((v) => v + c.cash); setRep((r) => Math.max(0, Math.min(100, r + c.rep))); setLog([...log, c]);
    setNode(c.next ?? '__end');
  };

  if (!s) {
    return (
      <div class="grid gap-4 sm:grid-cols-2">
        {SCENARIOS.map((x) => (
          <button type="button" class="card p-5 text-left hover:border-ember" onClick={() => begin(x)}>
            <span class="chip">Chapter {x.chapter}</span>
            <span class="mt-2 block font-serif text-lg font-semibold text-dusk">{x.title}</span>
            <span class="mt-1 block text-sm text-muted">{x.venture} · starting cash {npr(x.cash0)}</span>
          </button>
        ))}
      </div>
    );
  }

  const current = s.nodes[node];
  const last = log.at(-1);
  return (
    <div class="space-y-4">
      <div class="card flex flex-wrap items-center gap-4 p-4">
        <p class="font-semibold">{s.venture}</p>
        <p class="text-sm">Cash: <span class="font-semibold tabular-nums">{npr(cash)}</span></p>
        <div class="flex min-w-48 flex-1 items-center gap-2 text-sm">
          <span>Reputation</span>
          <span class="h-2.5 flex-1 overflow-hidden rounded bg-sand" role="meter" aria-valuenow={rep} aria-valuemin={0} aria-valuemax={100} aria-label="Brand reputation">
            <span class={`block h-full ${rep < 40 ? 'bg-ember' : 'bg-dusk'}`} style={{ width: `${rep}%` }} />
          </span>
          <span class="w-8 tabular-nums">{rep}</span>
        </div>
        <button type="button" class="btn btn-ghost" onClick={() => setSid(null)}>All scenarios</button>
      </div>
      {last && (
        <div class="card border-l-4 !border-l-ember p-4" role="status">
          <p class="text-sm"><span class="font-semibold">Consequence: </span>{last.feedback}</p>
          <p class="mt-1 text-xs text-muted">Cash {last.cash >= 0 ? '+' : ''}{npr(last.cash)} · Reputation {last.rep >= 0 ? '+' : ''}{last.rep} · Concept: {last.concept}</p>
        </div>
      )}
      {current ? (
        <div class="card p-5">
          <p class="font-serif text-lg leading-relaxed">{current.text}</p>
          <div class="mt-4 space-y-2">
            {current.choices.map((c) => <button type="button" class="btn btn-ghost w-full !justify-start text-left !font-normal" onClick={() => pick(c)}>{c.label}</button>)}
          </div>
        </div>
      ) : (
        <div class="card p-5">
          <p class="eyebrow">Scenario complete</p>
          <p class="mt-2 font-serif text-xl">Final cash {npr(cash)} · reputation {rep}/100</p>
          <p class="mt-2 text-sm">{rep >= 75 ? 'Strong: your choices protected the brand while managing money.' : rep >= 50 ? 'Mixed: review the concepts below and try a different path.' : 'Weak: the business survived but its reputation suffered. Try again.'}</p>
          <ul class="mt-3 list-disc space-y-1 pl-5 text-sm">{log.map((c) => <li>{c.concept}</li>)}</ul>
          <div class="mt-4 flex gap-2">
            <button type="button" class="btn btn-accent" onClick={() => begin(s)}>Replay</button>
            <a class="btn btn-ghost" href={base.replace(/\/$/, '') + `/chapter-${s.chapter}/`}>Go to Chapter {s.chapter}</a>
          </div>
        </div>
      )}
    </div>
  );
}
