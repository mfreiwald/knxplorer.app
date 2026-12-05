// Run: npm test (node --test, native TS type stripping)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inlineMarkdown } from './markdown.ts';

test('bold, italic and code', () => {
  assert.equal(
    inlineMarkdown('**Pro** and *Settings → Help* with `.knxproj`'),
    '<strong>Pro</strong> and <em>Settings → Help</em> with <code>.knxproj</code>',
  );
});

test('links keep absolute http(s) and mailto targets', () => {
  assert.equal(
    inlineMarkdown('See [privacy](https://knxplorer.app/privacy).'),
    'See <a href="https://knxplorer.app/privacy">privacy</a>.',
  );
  assert.equal(inlineMarkdown('[mail](mailto:a@b.c)'), '<a href="mailto:a@b.c">mail</a>');
});

test('unsafe link targets stay plain text', () => {
  assert.equal(inlineMarkdown('[x](javascript:alert(1))'), '[x](javascript:alert(1))');
});

test('HTML in the source is escaped', () => {
  assert.equal(inlineMarkdown('Gateway & <script>'), 'Gateway &amp; &lt;script&gt;');
});

test('markup inside code is literal', () => {
  assert.equal(inlineMarkdown('`**not bold**`'), '<code>**not bold**</code>');
});

test('star in plain text without a pair is kept', () => {
  assert.equal(inlineMarkdown('5 * 3'), '5 * 3');
});
