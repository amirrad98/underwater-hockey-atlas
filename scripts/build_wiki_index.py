"""Build compact navigation metadata. Full source write-ups load only on demand."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / 'src/wiki/source-index.json'
def build():
    rows = json.loads((ROOT / 'research/resource-inventory.json').read_text())['records']
    records = {row['inventoryId']: row for row in rows}
    catalogs = {r['file']: json.loads((ROOT / r['file']).read_text()) for r in rows}
    entries = []
    for path in sorted((ROOT / 'content/entries').glob('*.json')):
        e = json.loads(path.read_text())
        members = [records[key] for key in e['inventoryIds']]
        authorities = set()
        for row in members:
            items = catalogs[row['file']][row['collection']]
            raw = items[int(row['originalId'].split('-')[1])] if row['collection'] in ('mediaLinks','notIncluded') else next(item for item in items if item['id'] == row['originalId'])
            authority = raw.get('authority') or raw.get('publisherType') or raw.get('publisher_type') or row['type']
            authorities.add(str(authority))
        entries.append(dict(id=e['id'], title=e['title'], summary=e['summary'], category=e['category'], subcategory=e['subcategory'],
            status=e['access']['status'], checkedOn=e['access']['checkedOn'], language=e['attribution']['language'], publisher=e['attribution']['publisher'],
            catalogs=sorted({m['catalog'] for m in members}), authorities=sorted(authorities), inventoryIds=e['inventoryIds'],
            urls=list(dict.fromkeys([m['url'] for m in members]+[m['canonicalKey'] for m in members]))))
    return json.dumps(entries, ensure_ascii=False, separators=(',', ':')) + '\n'

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args = parser.parse_args()
    result = build()
    if args.check:
        if INDEX.read_text() != result:
            raise SystemExit('Stale wiki index. Run python3 scripts/build_wiki_index.py')
    else:
        INDEX.write_text(result)
