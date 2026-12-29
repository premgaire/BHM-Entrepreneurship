/**
 * Header menus, the tools hub and the cases index all read from here.
 * Every internal href must be a live route; case slugs are checked against src/data/cases.ts
 * at build time (an unknown slug throws).
 */
import { SITE_CONFIG } from '../config/site';
import { cases, type NepalCase } from './cases';

export interface NavLink { href: string; title: string; meta?: string; external?: boolean }
export interface CaseTheme { id: string; title: string; blurb: string; slugs: string[]; extra?: NavLink[] }

const BIZ = SITE_CONFIG.sisters.bizlab;

/**
 * The seven BHM cases are all set in Nepal, so "Nepali Hospitality" holds the community and heritage
 * ventures and the other groups sort the rest by business model. Each case appears in exactly one theme.
 * Groups with few BHM cases point to the matching interactive drills (or, for global chains, to BizLab).
 */
export const CASE_THEMES: CaseTheme[] = [
  {
    id: 'nepali-hospitality',
    title: 'Nepali Hospitality',
    blurb: 'Community, heritage and eco-lodge ventures rooted in local culture',
    slugs: ['bandipur-heritage-boutique-hotel', 'ghandruk-ilam-earth-sheltered-eco-lodge', 'chitwan-bardia-canopy-treehouse-retreat'],
  },
  {
    id: 'global-luxury',
    title: 'Global & Luxury Chains',
    blurb: 'Premium ventures for international guests',
    slugs: ['rara-kalinchowk-geodesic-glamping', 'manang-high-altitude-ski-lodge'],
    extra: [{ href: `${BIZ}/cases/`, title: 'Global chain cases on BizLab', meta: 'Starbucks, KFC and more', external: true }],
  },
  {
    id: 'sme-cloud-kitchens',
    title: 'SME & Cloud Kitchens',
    blurb: 'Small food and beverage businesses and their growth choices',
    slugs: ['pokhara-paragliding-lakeside-microbrewery'],
    extra: [{ href: '/tools/scenario-drills/', title: 'Cloud kitchen and café drills', meta: 'Scenario Drills' }],
  },
  {
    id: 'operations-crisis',
    title: 'Operations & Crisis',
    blurb: 'Extreme logistics, service failures and compliance',
    slugs: ['langtang-everest-thermal-igloo-village'],
    extra: [{ href: '/tools/casedeck/', title: 'Overbooking, hygiene and guest-recovery drills', meta: 'CaseDeck' }],
  },
];

export function themeCases(t: CaseTheme): NepalCase[] {
  return t.slugs.map((s) => {
    const c = cases.find((x) => x.slug === s);
    if (!c) throw new Error(`CASE_THEMES: unknown case slug "${s}"`);
    return c;
  });
}

/** Venture name without the long subtitle, for menus ("Snowline Manang: A High-Altitude…" → "Snowline Manang"). */
export const shortCaseTitle = (c: NepalCase) => c.title.split(':')[0];

export const TOOLKIT: NavLink[] = [
  { href: '/tools/casedeck/', title: 'Hospitality CaseDeck', meta: '2-minute case drills' },
  { href: '/tools/scenario-drills/', title: 'Scenario Drills', meta: 'Branching choices' },
  { href: '/tools/flashcards/', title: 'Hospitality Flashcards', meta: 'ADR, RevPAR, F&B' },
  { href: '/tools/feasibility-calculator/', title: 'Feasibility Calculator', meta: 'RevPAR, break-even' },
  { href: '/tools/business-canvas/', title: 'Business Model Canvas', meta: 'Autosaves, prints' },
  { href: '/tools/pitch-simulator/', title: 'Decision Simulator', meta: 'Investor pitches' },
  { href: '/venture-map/', title: 'Venture Lab Map', meta: 'Cases on a map' },
];

/** General business tools on the sister site. Linked, never copied, so BHM stays hospitality-only. */
export const BIZLAB_TOOLS: NavLink[] = [
  { href: `${BIZ}/toolkit/simlab/`, title: 'SimLab', meta: 'Startup simulation game', external: true },
  { href: `${BIZ}/toolkit/sme-reset/`, title: '7-Day SME Reset', meta: 'Profit check for small firms', external: true },
  { href: `${BIZ}/toolkit/pitchready/`, title: 'PitchReady', meta: 'AI pitch feedback', external: true },
];
