// Custom Worker entrypoint (astro.config → adapter.workerEntryPoint).
// Picks the page language from the system (Accept-Language) in both directions; there is no manual switch.
// Only page paths are routed through the Worker (wrangler.jsonc → assets.run_worker_first);
// assets are served directly. Without the Worker the static pages work unchanged.
import type { SSRManifest } from 'astro';
import { App } from 'astro/app';
import { handle } from '@astrojs/cloudflare/handler';
import { canonicalHostRedirect, languageRedirect, pageFor } from './i18n/negotiate.ts';

type Env = { ASSETS: { fetch: (req: Request | string) => Promise<Response> }; [key: string]: unknown };
type Ctx = { waitUntil: (p: Promise<unknown>) => void; passThroughOnException?: () => void };

const VARY = 'Accept-Language';

export function createExports(manifest: SSRManifest) {
  const app = new App(manifest);

  const fetch = async (request: Request, env: Env, context: Ctx) => {
    // www.knxplorer.app → knxplorer.app before anything else (one canonical host for SEO).
    const canonical = canonicalHostRedirect(request.url);
    if (canonical) return Response.redirect(canonical, 301);

    const target = languageRedirect({
      method: request.method,
      url: request.url,
      acceptLanguage: request.headers.get('accept-language'),
      userAgent: request.headers.get('user-agent'),
    });
    if (target) {
      return new Response(null, {
        status: 302,
        headers: { Location: target, Vary: VARY, 'Cache-Control': 'private, no-store' },
      });
    }

    // @ts-expect-error — adapter handler types expect the full Cloudflare ExecutionContext
    const response: Response = await handle(manifest, app, request, env, context);
    if (!pageFor(new URL(request.url).pathname)) return response;
    const out = new Response(response.body, response);
    out.headers.set('Vary', VARY);
    return out;
  };

  return { default: { fetch } };
}
