import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

interface Picture { subject:string; type:string; file:string; licence:string; licenceUrl:string; alt:string; credit:string; width:number; height:number; url:string; changes:string; decision:string }
const rows: {id:string; media:Picture[]}[] = JSON.parse(readFileSync('docs/evidence/media-inventory.json','utf8'));

test('approved image ledger and local image files correspond exactly and meet both storage budgets', () => {
  const published = rows.flatMap(row => row.media.filter(m => m.decision === 'added').map(m => ({id:row.id,m})));
  const files = readdirSync('public/media',{recursive:true,encoding:'utf8'}).filter(f => statSync(path.join('public/media',f)).isFile() && f!=='RIGHTS.md');
  assert.deepEqual(published.map(({m}) => m.file).sort(), files.map(f => 'media/'+f).sort());
  let total = 0;
  for (const {id,m} of published) {
    assert.ok(m.file.startsWith('media/'+id+'/'));
    assert.match(m.file,/\.(webp|jpe?g)$/);
    assert.match(m.licence,/^(Public domain|CC BY-SA (3\.0|4\.0))$/);
    for (const value of [m.credit,m.licenceUrl,m.alt,m.subject,m.url,m.changes]) assert.ok(value?.trim());
    assert.ok(m.width>0 && m.height>0);
    const bytes = statSync('public/'+m.file).size;
    assert.ok(bytes>0 && bytes<=250000,m.file);
    total += bytes;
  }
  assert.ok(total<=20000000);
});
