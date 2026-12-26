import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { CT_KINDS, ctBuild, ctPlain } from './contracts.mjs';
import { EXAMPLES, exampleText } from './make-examples.mjs';

test('every example is complete and matches the file in examples/', () => {
  for (const [name, x] of Object.entries(EXAMPLES)) {
    assert.equal(ctBuild(x).left, 0, name);
    assert.equal(readFileSync(new URL(`./examples/${name}.md`, import.meta.url), 'utf8'), exampleText(name));
  }
  assert.equal(new Set(Object.values(EXAMPLES).map((x) => x.kind)).size, CT_KINDS.length);
});
test('open blanks are counted and shown in brackets', () => {
  const r = ctBuild({ kind: 'photo' });
  assert.ok(r.left >= 5);
  assert.match(ctPlain(r), /\[Your name or company\]/);
});
test('a wrong date never becomes a date', () => {
  assert.match(ctPlain(ctBuild({ kind: 'service', start: '2027-13-01' })), /Work starts on \[/);
});
