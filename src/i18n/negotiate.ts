// Server-side language negotiation for the Worker (no Astro imports — runs in the edge entrypoint and in tests).
// Rule: redirect en pages to their German counterpart only if Accept-Language prefers German over English,
// no `lang` cookie is set (manual choice wins), and the client is not a crawler.
import { routes } from './routes.ts';

export const LANG_COOKIE = 'lang';
export const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless/i;

/** Parses Accept-Language and returns the best q-value for each primary language tag. */
export function languageWeights(header: string | null | undefined): Map<string, { q: number; pos: number }> {
  const weights = new Map<string, { q: number; pos: number }>();
  if (!header) return weights;
  header.split(',').forEach((part, pos) => {
    const [tag, ...params] = part.trim().split(';');
    if (!tag) return;
    const primary = tag.trim().toLowerCase().split('-')[0];
    if (!primary || primary === '*') return;
    let q = 1;
    for (const p of params) {
      const m = /^\s*q\s*=\s*([0-9.]+)\s*$/i.exec(p);
      if (m) q = Number(m[1]);
    }
    if (!Number.isFinite(q) || q <= 0) return;
    const prev = weights.get(primary);
    if (!prev || q > prev.q) weights.set(primary, { q, pos: prev ? Math.min(prev.pos, pos) : pos });
  });
  return weights;
}

/** True if German is preferred over English (higher q; on a tie, earlier position wins). */
export function prefersGerman(header: string | null | undefined): boolean {
  const w = languageWeights(header);
  const de = w.get('de');
  if (!de) return false;
  const en = w.get('en');
  if (!en) return true;
  return de.q > en.q || (de.q === en.q && de.pos < en.pos);
}

export function readCookie(header: string | null | undefined, name: string): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return undefined;
}

/** German counterpart of an English page path, or undefined if the path is not an English page. */
export function germanPathFor(pathname: string): string | undefined {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  for (const r of Object.values(routes)) {
    if (r.en === normalized) return r.de;
  }
  return undefined;
}

export interface RedirectInput {
  method: string;
  url: string;
  acceptLanguage?: string | null;
  cookie?: string | null;
  userAgent?: string | null;
}

/** Returns the absolute redirect target, or undefined if the request should be served as is. */
export function languageRedirect({ method, url, acceptLanguage, cookie, userAgent }: RedirectInput): string | undefined {
  if (method !== 'GET' && method !== 'HEAD') return undefined;
  if (readCookie(cookie, LANG_COOKIE)) return undefined;
  if (userAgent && BOT_UA.test(userAgent)) return undefined;
  const u = new URL(url);
  const target = germanPathFor(u.pathname);
  if (!target || !prefersGerman(acceptLanguage)) return undefined;
  return new URL(target + u.search, u).href;
}
