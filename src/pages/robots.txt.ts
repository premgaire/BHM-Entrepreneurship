import type { APIRoute } from 'astro';
import { SITE_CONFIG, url } from '../config/site';

/**
 * Served as /robots.txt. Generated (not a file in public/) so the Sitemap line follows
 * SITE_URL / BASE_PATH; with the defaults it points to https://bhm.premgaire.com.np/sitemap-index.xml.
 */
const body = `# BHM Entrepreneurship: ${SITE_CONFIG.siteUrl}
# Everything public may be crawled.

User-agent: Googlebot
Allow: /

# Google AdSense crawler: needs to read every page that can show ads.
User-agent: Mediapartners-Google
Allow: /

User-agent: *
Allow: /

Sitemap: ${SITE_CONFIG.siteUrl}${url('/sitemap-index.xml')}
`;

export const GET: APIRoute = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
