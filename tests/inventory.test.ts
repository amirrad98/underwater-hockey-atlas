import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Guards the denominator of SPEC R-COV-1: the committed inventory must list every
// resource record in every research catalog, so coverage cannot be measured on a subset.
const read = (name: string) => JSON.parse(readFileSync(new URL(`../research/${name}`, import.meta.url), 'utf8'));
const inventory = read('resource-inventory.json') as { counts: { records: number }; records: { inventoryId: string; url: string; canonicalKey: string }[] };

const expected: string[] = [];
const coaching = read('uwh_coaching_equipment.json');
for (const s of coaching.sources) expected.push(`coaching:sources:${s.id}`);
coaching.mediaLinks.forEach((m: { sourceId: string }, i: number) => expected.push(`coaching:mediaLinks:media-${i}-${m.sourceId}`));
for (const s of read('uwh_rules_safety.json').resources) expected.push(`rules:resources:${s.id}`);
for (const s of read('uwh_world_directory.json').sources) expected.push(`world:sources:${s.id}`);
for (const s of read('uwh_timber_whales.json').sources) expected.push(`club:sources:${s.id}`);
for (const s of read('uwh_wiki_expansion.json').sources) expected.push(`wiki:sources:${s.id}`);
for (const s of read('uwh_playbook_expansion.json').sources) expected.push(`playbook:sources:${s.id}`);
const suppliers = read('uwh_suppliers.json');
for (const s of suppliers.sources) expected.push(`suppliers:sources:${s.id}`);
for (const s of suppliers.suppliers) expected.push(`suppliers:suppliers:${s.id}`);
suppliers.notIncluded.forEach((_: unknown, i: number) => expected.push(`suppliers:notIncluded:excluded-${i}`));

test('resource inventory lists every record of every research catalog exactly once', () => {
  const ids = inventory.records.map(r => r.inventoryId);
  assert.equal(new Set(ids).size, ids.length, 'duplicate inventory ids');
  assert.deepEqual([...ids].sort(), [...expected].sort());
  assert.equal(inventory.counts.records, expected.length);
  assert.ok(expected.length >= 301, `inventory shrank to ${expected.length}`);
  for (const r of inventory.records) assert.ok(r.canonicalKey, r.inventoryId);
});
