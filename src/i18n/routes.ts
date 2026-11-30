// Locales + route map. Kept free of copy imports so the Worker entrypoint stays small.
export const locales = ['en', 'de'] as const;
export type Lang = (typeof locales)[number];

/** Route keys → path per locale. The app links to /privacy and /support — keep those stable. */
export const routes = {
  home: { en: '/', de: '/de' },
  support: { en: '/support', de: '/de/support' },
  privacy: { en: '/privacy', de: '/de/privacy' },
  legal: { en: '/legal', de: '/de/impressum' },
} as const satisfies Record<string, Record<Lang, string>>;
export type RouteKey = keyof typeof routes;
