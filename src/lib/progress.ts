/** Reading progress, stored only in this browser (localStorage). */
const KEY = 'bhm-ent-progress-v1';

export function readProgress(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

export function setRead(key: string, read = true): void {
  const p = readProgress();
  if (read) p[key] = Date.now();
  else delete p[key];
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage full or blocked: progress is a convenience only */
  }
  window.dispatchEvent(new Event('progress-changed'));
}
