/**
 * SITE_CONFIG: the one place to change when deploying somewhere new.
 *
 * Live site: https://bhm.premgaire.com.np (the default below; no SITE_URL needed).
 * Cloudflare (custom .com.np domain): SITE_URL=https://example.com.np, BASE_PATH=/
 * GitHub Pages project site:                SITE_URL=https://<user>.github.io, BASE_PATH=/<repo>/
 *
 * Both values can be set as environment variables at build time, so the same
 * code deploys to either host without edits.
 */
const env = (typeof process !== 'undefined' ? process.env : {}) as Record<string, string | undefined>;

function normaliseBase(b: string | undefined): string {
  if (!b || b === '/') return '/';
  return '/' + b.replace(/^\/+|\/+$/g, '') + '/';
}

export const SITE_CONFIG = {
  name: 'BHM Entrepreneurship',
  title: 'Fundamentals of Entrepreneurship: A Hospitality and Tourism Perspective',
  shortTitle: 'BHM Entrepreneurship',
  description:
    'Free digital textbook and study portal for Pokhara University BHM MGT 312 Fundamentals of Entrepreneurship: chapter notes, Nepal hospitality cases, past questions, quizzes and venture tools.',
  author: 'Prem N. Gaire',
  /** Byline credential (E-E-A-T), same wording as BizLab. */
  authorCredential: 'Lecturer, Boston International College (affiliated with Pokhara University)',
  contactEmail: 'namaste@premgaire.com.np',
  /** Sister sites by the same author. BHM stays hospitality-only; general business tools live on BizLab. */
  sisters: {
    bizlab: 'https://biz.premgaire.com.np',
    home: 'https://premgaire.com.np',
  },
  course: { code: 'MGT 312', university: 'Pokhara University', programme: 'BHM', semester: 'V' },
  siteUrl: (env.SITE_URL ?? 'https://bhm.premgaire.com.np').replace(/\/+$/, ''),
  base: normaliseBase(env.BASE_PATH),
  locale: 'en-NP',
  themeColor: "#3B2A5E",
  adsense: {
    enabled: env.ADSENSE_ENABLED !== 'false',
    publisherId: 'ca-pub-2456507055874040',
  },
} as const;

/** Prefix a site-relative path with the configured base. */
export function url(path = '/'): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('#') || path.startsWith('mailto:')) return path;
  const clean = path.replace(/^\/+/, '');
  return SITE_CONFIG.base + clean;
}
