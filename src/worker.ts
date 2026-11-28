// Custom Worker entrypoint (astro.config → adapter.workerEntryPoint).
// Adds a server-side language redirect in front of the static site; everything else is the adapter's default.
// Only the English page paths are routed through the Worker (wrangler.jsonc → assets.run_worker_first);
// assets and /de/* are served directly. Without the Worker the static pages work unchanged.
import type { SSRManifest } from 'astro';
import { App } from 'astro/app';
import { handle } from '@astrojs/cloudflare/handler';
import { germanPathFor, languageRedirect } from './i18n/negotiate.ts';

type Env = { ASSETS: { fetch: (req: Request | string) => Promise<Response> }; [key: string]: unknown };
type Ctx = { waitUntil: (p: Promise<unknown>) => void; passThroughOnException?: () => void };

const VARY = 'Accept-Language, Cookie';

export function createExports(manifest: SSRManifest) {
  const app = new App(manifest);

  const fetch = async (request: Request, env: Env, context: Ctx) => {
    const target = languageRedirect({
      method: request.method,
      url: request.url,
      acceptLanguage: request.headers.get('accept-language'),
      cookie: request.headers.get('cookie'),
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
    if (!germanPathFor(new URL(request.url).pathname)) return response;
    const out = new Response(response.body, response);
    out.headers.set('Vary', VARY);
    return out;
  };

  return { default: { fetch } };
}
