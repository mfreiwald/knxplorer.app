import { en } from './en';
import { de } from './de';

import { locales, routes, type Lang, type RouteKey } from './routes';

export { locales, routes };
export type { Lang, RouteKey };
export const defaultLang: Lang = 'en';

export type Dict = typeof en;
const dicts: Record<Lang, Dict> = { en, de };
export const t = (lang: Lang): Dict => dicts[lang];

export const path = (lang: Lang, route: RouteKey, hash = '') => routes[route][lang] + hash;

export const site = {
  url: 'https://knxplorer.app',
  email: 'knxplorer@freiwald.dev',
  author: 'Michael Freiwald',
  authorUrl: 'https://freiwald.dev',
  eula: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  appStoreId: '1667641210',
  /** Flip to true once the app is live: shows the store badge + Smart App Banner. */
  appStoreLive: false,
  /** Flip to true once `make shots-web` (app repo) filled public/shots/{en,de}/{scene}-{light,dark}.png. */
  screenshotsAvailable: false,
} as const;

export const appStoreUrl = (lang: Lang) =>
  `https://apps.apple.com/${lang === 'de' ? 'de' : 'us'}/app/id${site.appStoreId}`;

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
