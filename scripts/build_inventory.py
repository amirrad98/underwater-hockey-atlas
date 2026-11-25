"""Build research/resource-inventory.json: every resource record in every research catalog.

The inventory is the denominator for the embedded-wiki coverage requirement (docs/SPEC.md).
Each catalog record keeps its own row (catalog, original id, title, URL, type). Records are
grouped by canonical URL into `canonicalKey` so duplicates across catalogs are visible.

Run: python3 scripts/build_inventory.py          (write)
     python3 scripts/build_inventory.py --check  (exit 1 if the committed file is stale)
"""
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'research' / 'resource-inventory.json'


def read(name):
    return json.loads((ROOT / 'research' / f'uwh_{name}.json').read_text())


def canon(url):
    """Mirror of canonicalSourceUrl in src/data.ts (host, trailing slash, tracking params)."""
    p = urlsplit(url)
    host = p.netloc.lower().removeprefix('www.')
    path = p.path.rstrip('/') or '/'
    if host == 'cmas.org' and path in ['/hockey', '/hockey.html']:
        path = '/hockey'
    if host == 'underwaterhockeynz.com':
        path = path.lower()
    q = urlencode([(k, v) for k, v in parse_qsl(p.query) if not k.startswith('utm_') and k not in ['fbclid', 'img_index']])
    return urlunsplit(('https', host, path, q, ''))


def kind_of(catalog, rec):
    for key in ('type', 'category', 'publisher_type', 'publisherType', 'authority'):
        v = rec.get(key)
        if isinstance(v, str) and v:
            return v
    return catalog


rows = []


def add(catalog, collection, rec, rid, title, url, rtype):
    rows.append({
        'inventoryId': f'{catalog}:{collection}:{rid}',
        'catalog': catalog,
        'file': f'research/uwh_{ {"coaching": "coaching_equipment", "rules": "rules_safety", "world": "world_directory", "club": "timber_whales", "wiki": "wiki_expansion", "playbook": "playbook_expansion", "suppliers": "suppliers"}[catalog] }.json',
        'collection': collection,
        'originalId': rid,
        'title': title,
        'url': url,
        'canonicalUrl': canon(url) if url else None,
        'type': rtype,
    })


c = read('coaching_equipment')
for s in c['sources']:
    add('coaching', 'sources', s, s['id'], s['title'], s['url'], kind_of('coaching', s))
for i, m in enumerate(c['mediaLinks']):
    add('coaching', 'mediaLinks', m, f'media-{i}-{m["sourceId"]}', m['title'], m['url'], 'media collection')
r = read('rules_safety')
for s in r['resources']:
    add('rules', 'resources', s, s['id'], s['title'], s['url'], kind_of('rules', s))
w = read('world_directory')
for s in w['sources']:
    add('world', 'sources', s, s['id'], s['title'], s['url'], 'world source')
t = read('timber_whales')
for s in t['sources']:
    add('club', 'sources', s, s['id'], s['title'], s['url'], kind_of('club', s))
we = read('wiki_expansion')
for s in we['sources']:
    add('wiki', 'sources', s, s['id'], s['title'], s['url'], 'lesson source')
pb = read('playbook_expansion')
for s in pb['sources']:
    add('playbook', 'sources', s, s['id'], s['title'], s['url'], 'playbook source')
su = read('suppliers')
for s in su['sources']:
    add('suppliers', 'sources', s, s['id'], s['title'], s['url'], kind_of('suppliers', s))
for s in su['suppliers']:
    add('suppliers', 'suppliers', s, s['id'], s['name'], s['url'], 'supplier: ' + s.get('businessModel', ''))
for i, s in enumerate(su['notIncluded']):
    add('suppliers', 'notIncluded', s, f'excluded-{i}', s['name'], s.get('url') or '', 'excluded supplier')

# Group by canonical URL so one wiki page can serve every duplicate record.
groups = {}
for row in rows:
    key = row['canonicalUrl'] or row['inventoryId']
    groups.setdefault(key, []).append(row['inventoryId'])
for row in rows:
    key = row['canonicalUrl'] or row['inventoryId']
    row['canonicalKey'] = key
    row['duplicateOf'] = [x for x in groups[key] if x != row['inventoryId']]
    # Treatment observed on main at edd2e8c before the embedded-wiki rebuild.
    if row['collection'] == 'suppliers':
        row['baselineTreatment'] = 'supplier directory card with description and outbound link'
    elif row['collection'] == 'notIncluded':
        row['baselineTreatment'] = 'not rendered (exclusion note in catalog only)'
    elif row['collection'] == 'mediaLinks':
        row['baselineTreatment'] = 'not embedded; source card links out'
    elif row['catalog'] == 'suppliers':
        row['baselineTreatment'] = 'evidence line under supplier card with outbound link'
    else:
        row['baselineTreatment'] = 'resource-library card (title, one-paragraph note, outbound link)'

doc = {
    'generatedBy': 'scripts/build_inventory.py',
    'purpose': 'Denominator for SPEC R-COV-1: every inventory row must resolve to a local embedded wiki entry of real substance.',
    'counts': {
        'records': len(rows),
        'canonicalKeys': len(groups),
        'byCatalog': {k: sum(1 for x in rows if x['catalog'] == k) for k in dict.fromkeys(x['catalog'] for x in rows)},
        'byCollection': {k: sum(1 for x in rows if f"{x['catalog']}:{x['collection']}" == k) for k in dict.fromkeys(f"{x['catalog']}:{x['collection']}" for x in rows)},
    },
    'records': rows,
}
text = json.dumps(doc, indent=2, ensure_ascii=False) + '\n'
if '--check' in sys.argv:
    if not OUT.exists() or OUT.read_text() != text:
        print('research/resource-inventory.json is stale; run python3 scripts/build_inventory.py')
        sys.exit(1)
    print('inventory current:', doc['counts']['records'], 'records,', doc['counts']['canonicalKeys'], 'canonical keys')
else:
    OUT.write_text(text)
    print(json.dumps(doc['counts'], indent=1))
