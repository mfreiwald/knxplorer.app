// Run: npm test (node --test, native TS type stripping)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalHostRedirect, languageRedirect, pageFor, prefersGerman } from './negotiate.ts';

const base = 'https://knxplorer.app';
const de = 'de-DE,de;q=0.9,en;q=0.8';
const en = 'en-US,en;q=0.9';
const chrome = 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/130 Safari/537.36';
const go = (path: string, acceptLanguage: string | null, userAgent = chrome, method = 'GET') =>
  languageRedirect({ method, url: base + path, acceptLanguage, userAgent });

test('prefersGerman honours order and q-values', () => {
  assert.equal(prefersGerman(de), true);
  assert.equal(prefersGerman(en), false);
  assert.equal(prefersGerman('en-US,en;q=0.9,de;q=0.8'), false);
  assert.equal(prefersGerman('en;q=0.5,de;q=0.7'), true);
  assert.equal(prefersGerman('de;q=0.8,en;q=0.8'), true);
  assert.equal(prefersGerman('en,de'), false);
  assert.equal(prefersGerman('de-AT'), true);
  assert.equal(prefersGerman('de;q=0'), false);
  assert.equal(prefersGerman('fr-FR,fr;q=0.9'), false);
  assert.equal(prefersGerman(''), false);
  assert.equal(prefersGerman(null), false);
});

test('pageFor knows every page in both languages', () => {
  assert.deepEqual(pageFor('/')?.lang, 'en');
  assert.deepEqual(pageFor('/de')?.lang, 'de');
  assert.deepEqual(pageFor('/de/')?.lang, 'de');
  assert.deepEqual(pageFor('/support/')?.paths.de, '/de/support');
  assert.deepEqual(pageFor('/de/impressum')?.paths.en, '/legal');
  assert.equal(pageFor('/og-en.png'), undefined);
  assert.equal(pageFor('/_astro/x.css'), undefined);
  assert.equal(pageFor('/de/unknown'), undefined);
});

test('German system on an English page → German counterpart', () => {
  assert.equal(go('/', de), base + '/de');
  assert.equal(go('/support', de), base + '/de/support');
  assert.equal(go('/privacy?x=1', de), base + '/de/privacy?x=1');
  assert.equal(go('/legal', de), base + '/de/impressum');
  assert.equal(go('/de/support', de), undefined);
});

test('non-German system on a German page → English counterpart', () => {
  assert.equal(go('/de', en), base + '/');
  assert.equal(go('/de/', en), base + '/');
  assert.equal(go('/de/support', en), base + '/support');
  assert.equal(go('/de/privacy', 'fr-FR,fr;q=0.9'), base + '/privacy');
  assert.equal(go('/de/impressum', en), base + '/legal');
  assert.equal(go('/support', en), undefined);
});

test('no redirect for crawlers, missing header, assets or non-GET', () => {
  assert.equal(go('/', de, 'Mozilla/5.0 (compatible; Googlebot/2.1)'), undefined);
  assert.equal(go('/de', en, 'Mozilla/5.0 (compatible; bingbot/2.0)'), undefined);
  assert.equal(go('/de', en, 'Some Crawler'), undefined);
  assert.equal(go('/de', null), undefined);
  assert.equal(go('/de', ''), undefined);
  assert.equal(go('/favicon.svg', de), undefined);
  assert.equal(go('/', de, chrome, 'POST'), undefined);
  assert.equal(go('/', de, chrome, 'HEAD'), base + '/de');
});

test('www redirects to the bare domain, keeping path and query', () => {
  assert.equal(canonicalHostRedirect('https://www.knxplorer.app/de/support?x=1'), 'https://knxplorer.app/de/support?x=1');
  assert.equal(canonicalHostRedirect('https://www.knxplorer.app/'), 'https://knxplorer.app/');
  assert.equal(canonicalHostRedirect('https://knxplorer.app/privacy'), undefined);
  assert.equal(canonicalHostRedirect('https://pr-1-knxplorer-app.example.workers.dev/'), undefined);
});
