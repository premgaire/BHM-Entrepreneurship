import { readdir, writeFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * After the build, list every page and asset (except the large downloads) in
 * dist/precache.json. The service worker reads it on install so the whole
 * textbook, the cases and the quizzes work offline.
 */
export function pwaPrecache() {
  let base = '/';
  return {
    name: 'pwa-precache',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.endsWith('/') ? config.base : config.base + '/';
      },
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const files = [];
        const walk = async (d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) {
              if (p.includes(`${sep}downloads`)) continue; // fetched on demand, not precached
              await walk(p);
            } else if (!/\.(map|txt|xml)$/.test(e.name) && e.name !== 'sw.js' && (await stat(p)).size < 2_000_000) {
              let rel = relative(root, p).split(sep).join('/');
              if (rel.endsWith('index.html')) rel = rel.slice(0, -'index.html'.length);
              files.push(base + rel);
            }
          }
        };
        await walk(root);
        const version = Date.now().toString(36);
        await writeFile(join(root, 'precache.json'), JSON.stringify({ version, files }));
      },
    },
  };
}
