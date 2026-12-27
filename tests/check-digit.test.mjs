// Fictional numbers only. Extracts the pure parse logic from the single-file
// page and checks the remainder 0/1 warning presentation contract + CSP.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

const html = readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');

// Strict CSP already present: default-src 'none', inline script/style only,
// data: fonts/images, no connections.
const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
assert.match(csp, /default-src 'none'/);
assert.match(csp, /connect-src 'none'/);
assert.match(csp, /script-src 'unsafe-inline'/);
assert.match(csp, /font-src data:/);
assert.doesNotMatch(csp, /https?:/);
assert.doesNotMatch(html, /fetch\(|XMLHttpRequest|WebSocket|sendBeacon/);

const a = html.indexOf('const WEIGHTS');
const b = html.indexOf('function animateCountUp', a);
assert.ok(a !== -1 && b > a, 'parse markers not found');
const ctx = vm.createContext({
  console,
  window: { __lang: 'en' },
  t: (ar, en) => en,
});
vm.runInContext(html.slice(a, b) + ';globalThis.__parseId = parseId;', ctx);
const parseId = ctx.__parseId;

// Build fictional IDs (Cairo 01, born 2000-01-01, serial varies) and find
// remainder 0 / 1 / normal cases programmatically.
const W = [2, 7, 6, 5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
function fictional(serial, check) {
  const first13 = `300010101${String(serial).padStart(4, '0')}`;
  const rem = [...first13].reduce((s, d, i) => s + Number(d) * W[i], 0) % 11;
  let expected = 11 - rem;
  if (expected > 9) expected -= 10;
  return { id: first13 + (check ?? expected), rem, expected };
}
const found = {};
for (let serial = 0; serial < 200 && Object.keys(found).length < 3; serial++) {
  const f = fictional(serial);
  if (f.rem <= 1 && !found[`rem${f.rem}`]) found[`rem${f.rem}`] = f;
  if (f.rem > 1 && !found.normal) found.normal = f;
}
assert.ok(found.rem0 && found.rem1 && found.normal, 'edge cases not found');

// Matching mapped digit in edge case: valid, no warning.
for (const key of ['rem0', 'rem1']) {
  const res = parseId(found[key].id);
  assert.strictEqual(res.checkValid, true, key);
  assert.strictEqual(res.checkWarning, false, key);
}
// Mismatching digit in edge case: warning, not hard invalid.
for (const key of ['rem0', 'rem1']) {
  const wrong = (found[key].expected + 1) % 10;
  const res = parseId(fictional(Number(found[key].id.slice(9, 13)), wrong).id);
  assert.strictEqual(res.checkValid, false, key);
  assert.strictEqual(res.checkWarning, true, key);
  assert.strictEqual(res.badSegs.has('check'), false, key);
  assert.strictEqual(res.errors.length, 0, key);
}
// Normal mismatch stays an error.
const wrongNormal = (found.normal.expected + 1) % 10;
const resN = parseId(fictional(Number(found.normal.id.slice(9, 13)), wrongNormal).id);
assert.strictEqual(resN.checkValid, false);
assert.strictEqual(resN.checkWarning, false);
assert.strictEqual(resN.badSegs.has('check'), true);

console.log('check-digit + CSP tests OK');
