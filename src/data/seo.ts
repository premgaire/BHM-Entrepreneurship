/**
 * Search tuning for textbook pages, from the Google Search Console audit of December 2026
 * (BizLab repo: docs/gsc_seo_audit_2026-12.md, BHM quick wins and section 3).
 *
 * Kept here, not in src/content/book/, because scripts/convert_book.py regenerates the book
 * Markdown from the manuscript. Keys are "chapter-N/page-slug".
 *
 * - title: the full <title>, used as-is (no site suffix), at most 60 characters.
 * - description: meta description, at most 160 characters.
 * - lead / leadList: a short direct answer shown above the book text, for the query the page ranks for.
 * - bizlab: links to the same topic on BizLab (general business examples). Every URL is in BizLab's sitemap.
 */
import { SITE_CONFIG } from '../config/site';

const BIZ = SITE_CONFIG.sisters.bizlab;
const BBA = `${BIZ}/academics/courses/entrepreneurship-innovation-bba`;

export interface RelatedLink { href: string; label: string; note?: string }
export interface PageSeo {
  title?: string;
  description?: string;
  lead?: string;
  leadList?: string[];
  bizlab?: RelatedLink[];
}

export const PAGE_SEO: Record<string, PageSeo> = {
  'chapter-5/international-business-strategies': {
    title: 'International Business Strategies: 4 Types, Hotel Examples',
    description:
      'The 4 types of international business strategy (international, multidomestic, global, transnational) compared in one table, with hotel and restaurant examples and a short FAQ.',
    lead: 'An international business strategy is the way a firm balances two pressures when it works across countries: global integration (standardise to cut cost) and local responsiveness (adapt to each market). The balance gives four types: international, multidomestic, global and transnational.',
  },
  'chapter-4/opportunity-recognition': {
    title: 'Opportunity Recognition: Meaning, Process and Examples',
    description:
      'Opportunity recognition in entrepreneurship: meaning, idea vs opportunity, the five-part process (alertness, prior knowledge, networks, patterns, search) and hospitality examples.',
    lead: 'Opportunity recognition is the process by which an entrepreneur notices that an idea can meet a real need that customers will pay for, at a profit and at the right time; in short, spotting an idea worth turning into a business.',
    bizlab: [
      { href: `${BBA}/opportunity-recognition/`, label: 'Opportunity recognition on BizLab', note: 'Same topic with general business examples (BBA)' },
      { href: `${BIZ}/toolkit/ideabank/`, label: 'IdeaBank: 20 real Nepali problems', note: 'Practise spotting opportunities' },
    ],
  },
  'chapter-3/entry-strategy-for-new-entry-exploitation': {
    title: 'What Is New Entry? Entry Strategy, Timing and Scope',
    description:
      'What a new entry is and how to choose an entry strategy: first mover vs late mover timing, niche vs broad scope, positioning and blue ocean, with Nepali hospitality examples.',
    lead: 'A new entry is offering a new product, entering a new market or creating a new organisation. An entry strategy is the plan for exploiting it, built on three decisions: when to enter (first or later), how wide to enter (niche or broad) and how to position against competitors.',
  },
  'chapter-4/methods-of-generating-ideas-and-solving-problems': {
    title: '4 Methods of Generating Ideas: Brainstorming, Focus Groups',
    description:
      'The 4 main methods of generating ideas (focus groups, brainstorming, brainwriting, problem inventory analysis) plus SCAMPER and design thinking, and which works best in a team.',
    lead: 'Which method is best in a team setting? For a group that must produce many ideas quickly, brainstorming is the classic choice; when a few voices dominate or members are shy, brainwriting works better because everyone writes ideas silently first. Use focus groups to test ideas with customers, and problem inventory analysis to start from the problems customers already report.',
    leadList: ['Focus groups', 'Brainstorming', 'Brainwriting', 'Problem inventory analysis'],
    bizlab: [
      { href: `${BBA}/brainstorming/`, label: 'Brainstorming on BizLab', note: 'General business examples (BBA)' },
      { href: `${BBA}/scamper-mind-mapping/`, label: 'SCAMPER and mind mapping on BizLab' },
    ],
  },
  'chapter-4/barriers-to-creative-thinking': {
    title: 'Barriers to Creative Thinking: 5 Types and Mental Locks',
    description:
      'Barriers to creative thinking listed: perceptual, cultural, emotional, intellectual and expressive, environmental and organisational, plus mental locks and how to overcome them.',
    lead: 'Barriers to creative thinking are habits, fears and surroundings that stop people producing or accepting new ideas. The five main types are:',
    leadList: [
      'Perceptual barriers: not seeing the problem clearly or from other angles',
      'Cultural barriers: norms and traditions that discourage questioning',
      'Emotional barriers: fear of failure, criticism or uncertainty',
      'Intellectual and expressive barriers: lack of knowledge or the means to express ideas',
      'Environmental and organisational barriers: rigid rules, no time, no support',
    ],
    bizlab: [{ href: `${BBA}/brainstorming/`, label: 'Brainstorming on BizLab', note: 'Techniques that break these barriers' }],
  },
  'chapter-6/business-registration-process-in-nepal': {
    title: 'Business Registration in Nepal: Online OCR and Franchise',
    description:
      'Business registration process in Nepal step by step: forms of business, online company registration with OCR (CAMIS), franchise business registration, and hospitality licences.',
    lead: 'In Nepal a company is registered online with the Office of the Company Registrar (OCR) through its CAMIS portal, then obtains a PAN/VAT number and local registration; a hotel or restaurant also needs sector licences. Sections 6.8.7 and 6.8.8 below cover online registration and franchise businesses.',
    bizlab: [
      { href: `${BBA}/legal-forms-of-business/`, label: 'Legal forms of business on BizLab', note: 'Sole trader, partnership, company compared (BBA)' },
      { href: `${BBA}/choosing-a-legal-form/`, label: 'Choosing a legal form on BizLab' },
    ],
  },
  'chapter-1/green-entrepreneurship': {
    title: 'Green Entrepreneurship: Meaning and Hospitality Examples',
    description:
      'Green entrepreneurship meaning: business that creates value while cutting environmental harm. Why it matters in hospitality, green practices for hotels, and Nepali examples.',
    lead: 'Green entrepreneurship (ecopreneurship) means starting and running a business that creates economic value while reducing harm to the environment, or actively improving it.',
  },
  'chapter-5/barriers-to-international-trade': {
    title: 'Barriers to International Trade: Tariff and Non-Tariff',
    description:
      'Barriers to international trade explained: tariff and non-tariff barriers, barriers specific to tourism and hospitality, trade agreements, and how entrepreneurs overcome them.',
    lead: 'Barriers to international trade are government policies or practical obstacles, such as tariffs, quotas, licences and visa rules, that restrict the flow of goods, services, money and people across borders.',
  },
  'chapter-7/business-model-canvas': {
    bizlab: [
      { href: `${BIZ}/toolkit/canvas/`, label: 'Canvas Builder on BizLab', note: 'Fill in a Business Model or Lean Canvas online' },
      { href: `${BBA}/business-model-canvas/`, label: 'Business Model Canvas on BizLab', note: 'General business examples (BBA)' },
    ],
  },
  // Reciprocal links for pages BizLab already links to (BizLab: BHM_RELATED in src/lib/textbook.ts).
  'chapter-4/common-sources-of-new-venture-ideas': {
    bizlab: [{ href: `${BBA}/seven-sources-of-innovation/`, label: 'Drucker’s seven sources of innovation on BizLab' }],
  },
  'chapter-4/creativity-innovation-and-entrepreneurship': {
    bizlab: [{ href: `${BBA}/creativity-invention-innovation/`, label: 'Creativity, invention and innovation on BizLab' }],
  },
  'chapter-4/creativity-process': {
    bizlab: [{ href: `${BBA}/creativity-invention-innovation/`, label: 'Creativity, invention and innovation on BizLab' }],
  },
  'chapter-2/corporate-entrepreneurship': {
    bizlab: [{ href: `${BBA}/social-and-corporate-entrepreneurship/`, label: 'Social and corporate entrepreneurship on BizLab' }],
  },
  'chapter-1/role-of-entrepreneurship-in-economic-development-of-nepal': {
    bizlab: [{ href: `${BBA}/economic-development/`, label: 'Entrepreneurship and economic development on BizLab' }],
  },
  'chapter-1/nature-and-development-of-entrepreneurship': {
    bizlab: [{ href: `${BBA}/entrepreneurship-in-nepal/`, label: 'Entrepreneurship in Nepal on BizLab' }],
  },
};

export const pageSeo = (chapter: number, page: string): PageSeo => PAGE_SEO[`chapter-${chapter}/${page}`] ?? {};
