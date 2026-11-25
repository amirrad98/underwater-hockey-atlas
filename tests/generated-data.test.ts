import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('generated sources reproduce, and each stale output is detected without modifying the checkout', () => {
  const check = (path: string) => spawnSync('python3', [join(path, 'scripts/check_generated.py')], { encoding: 'utf8' });
  const clean = check(process.cwd());
  assert.equal(clean.status, 0, clean.stderr);
  const temp = mkdtempSync(join(tmpdir(), 'atlas-generated-'));
  try {
    for (const folder of ['scripts', 'research']) cpSync(folder, join(temp, folder), { recursive: true });
    mkdirSync(join(temp, 'src'));
    const outputs = ['src/research-data.ts', 'src/suppliers.ts', 'research/resource-inventory.json'];
    for (const file of outputs) cpSync(file, join(temp, file));
    for (const file of outputs) {
      writeFileSync(join(temp, file), 'out of date');
      const result = check(temp);
      assert.equal(result.status, 1);
      assert.equal(result.stderr.trim(), 'Stale generated output: ' + file);
      cpSync(file, join(temp, file));
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test('reader navigation index reproduces from entries and research records', () => {
  const result = spawnSync('python3',['scripts/build_wiki_index.py','--check'],{encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
});
