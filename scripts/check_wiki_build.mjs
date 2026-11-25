import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const manifest = JSON.parse(
  readFileSync(new URL('.vite/manifest.json', dist), 'utf8'),
);
const sw = readFileSync(new URL('sw.js', dist), 'utf8');
const cache = new Set(
  JSON.parse(sw.match(/const FILES = (\[.*?\])\.map/)?.[1] ?? '[]'),
);
const expected = readdirSync(new URL('content/entries/', root)).map(
  (name) => 'content/entries/' + name,
);
for (const key of expected) {
  const chunk = manifest[key];
  assert.ok(chunk, 'Missing entry chunk: ' + key);
  assert.ok(cache.has(chunk.file), 'Entry missing from precache: ' + key);
}
const initial = new Set();
function collect(key) {
  const record = manifest[key];
  if (initial.has(record.file)) return;
  initial.add(record.file);
  for (const dependency of record.imports ?? []) collect(dependency);
}
collect('index.html');
for (const key of expected)
  assert.ok(
    !initial.has(manifest[key].file),
    'Source data eagerly loaded: ' + key,
  );
const size = [...initial].reduce(
  (total, file) => total + gzipSync(readFileSync(new URL(file, dist))).length,
  0,
);
assert.ok(size <= 379203, 'Initial JavaScript exceeds gzip budget: ' + size);
console.log(
  expected.length +
    ' entry chunks precached; ' +
    initial.size +
    ' initial JS file(s), ' +
    size +
    ' gzip bytes (limit 379203).',
);
