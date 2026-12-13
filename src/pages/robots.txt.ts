import type { APIRoute } from 'astro';
import { SITE_CONFIG, url } from '../config/site';
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_CONFIG.siteUrl}${url('/sitemap-index.xml')}\n`, { headers: { 'Content-Type': 'text/plain' } });
