/**
 * Portfolio "funnel" counters: visits, case studies read, résumé downloads, hellos.
 * Each browser counts once per session for visits/cases. Counts only, nothing personal.
 * Local previews use a separate "-dev" namespace so testing never inflates real numbers.
 */
import { COUNTER } from '../config';

export type Key = 'visits' | 'cases' | 'resume' | 'hello';
const local = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname) || location.hostname.endsWith('.claudeusercontent.com');
const NS = local ? `${COUNTER.ns}-dev` : COUNTER.ns;
const ss = { get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} } };

export async function hit(key: Key): Promise<number | null> {
  try {
    const r = await fetch(`${COUNTER.base}/hit/${NS}/${key}`, { keepalive: true });
    if (!r.ok) return null;
    return (await r.json()).value ?? null;
  } catch { return null; }
}
export async function get(key: Key): Promise<number | null> {
  try {
    const r = await fetch(`${COUNTER.base}/get/${NS}/${key}`);
    if (r.status === 404) return 0;
    if (!r.ok) return null;
    return (await r.json()).value ?? 0;
  } catch { return null; }
}

/** Your row number (visitor #N), once known. */
export const myRow = new Promise<number | null>((resolve) => {
  const saved = ss.get('mb-row');
  if (saved) return resolve(Number(saved));
  hit('visits').then((n) => { if (n) ss.set('mb-row', String(n)); resolve(n); });
});

export function initCounters() {
  if (/^\/work\/[^/]+\/$/.test(location.pathname) && !ss.get('mb-case')) { ss.set('mb-case', '1'); hit('cases'); }
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.endsWith('resume.pdf') && !ss.get('mb-cv')) { ss.set('mb-cv', '1'); hit('resume'); }
    if (href.startsWith('mailto:') && !ss.get('mb-hi')) { ss.set('mb-hi', '1'); hit('hello'); }
  });
  window.addEventListener('portfolio:hello', () => { if (!ss.get('mb-hi')) { ss.set('mb-hi', '1'); hit('hello'); } });
}
