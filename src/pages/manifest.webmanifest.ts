import type { APIRoute } from 'astro';
import { SITE_CONFIG, url } from '../config/site';
export const GET: APIRoute = () =>
  new Response(JSON.stringify({
    name: SITE_CONFIG.title,
    short_name: SITE_CONFIG.shortTitle,
    description: SITE_CONFIG.description,
    start_url: url('/'),
    scope: SITE_CONFIG.base,
    display: 'standalone',
    background_color: '#FBF7F4',
    theme_color: SITE_CONFIG.themeColor,
    lang: 'en',
    icons: [
      { src: url('/icons/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: url('/icons/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: url('/icons/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
