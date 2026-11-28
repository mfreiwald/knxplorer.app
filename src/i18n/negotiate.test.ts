// Run: npm test (node --test, native TS type stripping)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { germanPathFor, languageRedirect, prefersGerman } from './negotiate.ts';

const base = 'https://knxplorer.app';
const de = 'de-DE,de;q=0.9,en;q=0.8';
const chrome = 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/130 Safari/537.36';

test('prefersGerman honours order and q-values', () => {
  assert.equal(prefersGerman(de), true);
  assert.equal(prefersGerman('en-US,en;q=0.9'), false);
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

test('maps every English page to its German counterpart', () => {
  assert.equal(germanPathFor('/'), '/de');
  assert.equal(germanPathFor('/support'), '/de/support');
  assert.equal(germanPathFor('/support/'), '/de/support');
  assert.equal(germanPathFor('/privacy'), '/de/privacy');
  assert.equal(germanPathFor('/legal'), '/de/impressum');
  assert.equal(germanPathFor('/de/'), undefined);
  assert.equal(germanPathFor('/og-en.png'), undefined);
  assert.equal(germanPathFor('/_astro/x.css'), undefined);
});

test('redirects German browsers, keeps query', () => {
  const r = (path: string) => languageRedirect({ method: 'GET', url: base + path, acceptLanguage: de, userAgent: chrome });
  assert.equal(r('/'), base + '/de');
  assert.equal(r('/support'), base + '/de/support');
  assert.equal(r('/privacy?x=1'), base + '/de/privacy?x=1');
  assert.equal(r('/legal'), base + '/de/impressum');
  assert.equal(r('/de/support'), undefined);
  assert.equal(r('/favicon.svg'), undefined);
});

test('no redirect for English, cookie, bots or non-GET', () => {
  const req = { method: 'GET', url: base + '/', acceptLanguage: de, userAgent: chrome };
  assert.equal(languageRedirect({ ...req, acceptLanguage: 'en-US' }), undefined);
  assert.equal(languageRedirect({ ...req, cookie: 'lang=en' }), undefined);
  assert.equal(languageRedirect({ ...req, cookie: 'foo=1; lang=de' }), undefined);
  assert.equal(languageRedirect({ ...req, userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1)' }), undefined);
  assert.equal(languageRedirect({ ...req, userAgent: 'Some Crawler' }), undefined);
  assert.equal(languageRedirect({ ...req, method: 'POST' }), undefined);
  assert.equal(languageRedirect({ ...req, method: 'HEAD' }), base + '/de');
});
