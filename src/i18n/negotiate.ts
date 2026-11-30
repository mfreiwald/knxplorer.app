// Server-side language negotiation for the Worker (no Astro imports — runs in the edge entrypoint and in tests).
// The page language follows the system, like light/dark: there is no manual switch.
// German preferred in Accept-Language → German page; otherwise → English page. Crawlers are never redirected,
// so both language URLs stay indexable (hreflang/x-default in the HTML).
import { locales, routes, type Lang } from './routes.ts';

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

/** Language + counterpart paths of a page path, or undefined if the path is not a page. */
export function pageFor(pathname: string): { lang: Lang; paths: Record<Lang, string> } | undefined {
  const trimmed = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  for (const r of Object.values(routes)) {
    for (const lang of locales) {
      if (r[lang] === trimmed) return { lang, paths: r };
    }
  }
  return undefined;
}

export interface RedirectInput {
  method: string;
  url: string;
  acceptLanguage?: string | null;
  userAgent?: string | null;
}

/** Language the visitor's system asks for. */
export const systemLang = (acceptLanguage: string | null | undefined): Lang =>
  prefersGerman(acceptLanguage) ? 'de' : 'en';

/** Returns the absolute redirect target, or undefined if the request should be served as is. */
export function languageRedirect({ method, url, acceptLanguage, userAgent }: RedirectInput): string | undefined {
  if (method !== 'GET' && method !== 'HEAD') return undefined;
  if (userAgent && BOT_UA.test(userAgent)) return undefined;
  // No header at all: not a regular browser (scripts, link checkers) — serve what was asked for.
  if (!acceptLanguage || !acceptLanguage.trim()) return undefined;
  const u = new URL(url);
  const page = pageFor(u.pathname);
  if (!page) return undefined;
  const want = systemLang(acceptLanguage);
  if (want === page.lang) return undefined;
  return new URL(page.paths[want] + u.search, u).href;
}

/** www.knxplorer.app → knxplorer.app (permanent). Returns the target, or undefined if the host is canonical. */
export function canonicalHostRedirect(url: string): string | undefined {
  const u = new URL(url);
  if (!u.hostname.startsWith('www.')) return undefined;
  u.hostname = u.hostname.slice(4);
  return u.href;
}
