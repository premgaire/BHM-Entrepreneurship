import { useEffect, useMemo, useState } from 'preact/hooks';

export interface Card { front: string; back: string; deck: string; ref?: string }
interface Props { cards: Card[]; decks: string[] }
const KEY = 'bhm-ent-flash-known-v1';

export default function Flashcards({ cards, decks }: Props) {
  const [deck, setDeck] = useState(decks[0]);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Record<string, boolean>>({});
  const [hideKnown, setHideKnown] = useState(false);
  const [seed, setSeed] = useState(0);

  useEffect(() => { try { setKnown(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* ignore */ } }, []);
  const list = useMemo(() => {
    let l = cards.filter((c) => c.deck === deck && !(hideKnown && known[c.front]));
    if (seed) l = l.map((c) => [Math.random(), c] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    return l;
  }, [deck, hideKnown, seed, cards]);
  const card = list[Math.min(i, list.length - 1)];
  const go = (d: number) => { setFlipped(false); setI((x) => (x + d + list.length) % list.length); };
  const mark = (v: boolean) => {
    const k = { ...known, [card.front]: v }; setKnown(k);
    try { localStorage.setItem(KEY, JSON.stringify(k)); } catch { /* ignore */ }
    go(1);
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,select,textarea')) return;
      if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); }
    };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  });
  const knownCount = cards.filter((c) => c.deck === deck && known[c.front]).length;
  const total = cards.filter((c) => c.deck === deck).length;

  return (
    <div>
      <div class="mb-4 flex flex-wrap items-center gap-2">
        <label class="text-sm font-semibold">Deck
          <select class="ml-2 rounded-lg border border-line bg-white px-3 py-2" value={deck} onChange={(e) => { setDeck((e.target as HTMLSelectElement).value); setI(0); setFlipped(false); }}>
            {decks.map((d) => <option>{d}</option>)}
          </select>
        </label>
        <button type="button" class="btn btn-ghost" onClick={() => { setSeed(seed + 1); setI(0); setFlipped(false); }}>Shuffle</button>
        <label class="flex items-center gap-2 text-sm"><input type="checkbox" checked={hideKnown} onChange={(e) => { setHideKnown((e.target as HTMLInputElement).checked); setI(0); }} /> Hide cards I know</label>
        <span class="ml-auto text-sm text-muted">{knownCount}/{total} known</span>
      </div>
      {!card ? <p class="card p-6">All cards in this deck are marked as known. Untick “Hide cards I know” to review them again.</p> : (
        <>
          <button type="button" onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Show term' : 'Show definition'}
            class="flip-card relative block h-72 w-full text-left [perspective:1200px]">
            <span class={`flip-inner absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
              <span class="card absolute inset-0 flex flex-col items-center justify-center p-8 text-center [backface-visibility:hidden]">
                <span class="eyebrow">{deck}</span>
                <span class="mt-3 font-serif text-3xl font-semibold text-dusk">{card.front}</span>
                <span class="mt-6 text-xs text-muted">Tap or press Space to flip</span>
              </span>
              <span class="card absolute inset-0 flex flex-col items-center justify-center overflow-y-auto bg-dusk-soft p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span class="font-serif text-lg leading-relaxed">{card.back}</span>
                {card.ref && <span class="mt-4 text-xs text-muted">{card.ref}</span>}
              </span>
            </span>
          </button>
          <div class="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" class="btn btn-ghost" onClick={() => go(-1)}>← Prev</button>
            <span class="text-sm tabular-nums text-muted">{Math.min(i, list.length - 1) + 1} / {list.length}</span>
            <button type="button" class="btn btn-ghost" onClick={() => go(1)}>Next →</button>
            <span class="ml-auto flex gap-2">
              <button type="button" class="btn btn-ghost" onClick={() => mark(false)}>Still learning</button>
              <button type="button" class="btn btn-primary" onClick={() => mark(true)}>I know this</button>
            </span>
          </div>
        </>
      )}
    </div>
  );
}
