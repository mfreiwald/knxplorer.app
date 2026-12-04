// Run: npm test (node --test, native TS type stripping)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { help } from './help.ts';

const de = help('de');
const en = help('en');

test('both languages have the same guides and FAQ structure', () => {
  assert.deepEqual(de.guides.map((g) => g.id), en.guides.map((g) => g.id));
  assert.deepEqual(de.faq.map((g) => g.id), en.faq.map((g) => g.id));
  assert.deepEqual(
    de.faq.map((g) => g.items.length),
    en.faq.map((g) => g.items.length),
  );
});

test('FAQ items are HTML for FaqList', () => {
  const item = en.faq.flatMap((g) => g.items).find((i) => i.a.includes('<a '));
  assert.ok(item, 'at least one answer with a link');
  assert.match(item.a, /<a href="https:\/\//);
});

test('guides render steps as HTML', () => {
  const widgets = de.guides.find((g) => g.id === 'widgets');
  assert.ok(widgets);
  assert.ok(widgets.steps.length > 0);
  assert.match(widgets.intro, /<strong>KNX-Schalter<\/strong>/);
});

test('nothing is empty', () => {
  for (const h of [de, en]) {
    for (const g of h.faq) {
      assert.ok(g.title.trim());
      for (const i of g.items) assert.ok(i.q.trim() && i.a.trim());
    }
    for (const g of h.guides) for (const s of g.steps) assert.ok(s.html.trim());
  }
});
