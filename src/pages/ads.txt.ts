import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';
// Authorises Google to sell ads on this domain (AdSense requirement).
export const GET: APIRoute = () =>
  new Response(`google.com, ${SITE_CONFIG.adsense.publisherId.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`, { headers: { 'Content-Type': 'text/plain' } });
