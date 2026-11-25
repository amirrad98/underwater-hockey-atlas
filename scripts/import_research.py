"""Rebuild normalized public content while preserving complete per-source provenance."""
import json
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode
ROOT=Path(__file__).resolve().parents[1]
def read(name): return json.loads((ROOT/'research'/f'uwh_{name}.json').read_text())
c,r,w,t=[read(n) for n in ['coaching_equipment','rules_safety','world_directory','timber_whales']]
def text(v):
 if v is None:return ''
 if isinstance(v,list):return ', '.join(map(str,v))
 if isinstance(v,dict):return '; '.join(f'{k}: {text(x)}' for k,x in v.items())
 return str(v)
def canon(url):
 p=urlsplit(url); host=p.netloc.lower().removeprefix('www.'); path=p.path.rstrip('/') or '/'
 # Known official index aliases checked during research.
 if host=='cmas.org' and path in ['/hockey','/hockey.html']:path='/hockey'
 if host=='underwaterhockeynz.com':path=path.lower()
 q=urlencode([(k,v) for k,v in parse_qsl(p.query) if not k.startswith('utm_') and k not in ['fbclid','img_index']])
 return urlunsplit(('https',host,path,q,''))
rows=[]; byurl={}; aliases={}
for catalog,records in [('coaching',c['sources']),('rules',r['resources']),('world',w['sources']),('club',t['sources'])]:
 for s in records:
  key=canon(s['url']); ident=f"{catalog}-{s['id']}".replace("_", "-"); aliases[f"{catalog}:{s['id']}"]=byurl.get(key,ident)
  if key in byurl:
   row=next(x for x in rows if x['id']==byurl[key]);row['sourceRecords'].append({'catalog':catalog,**s});continue
  byurl[key]=ident
  verify=text(s.get('verification',s.get('verification_status',s.get('verification_method',s.get('access_method','Unspecified')))))
  low=verify.lower()
  status='Snapshot conflict' if 'conflict' in low else 'Restricted' if 'login' in low or 'restricted' in low else 'Indexed' if any(x in low for x in ['indexed','search','timeout','error','cache miss','outgoing','page or indexed']) else 'Checked' if low in ['verified_content', 'opened', 'opened; text inspected'] else 'See source notes'
  if 'historical' in low:status='Historical'
  rows.append(dict(id=ident,title=s['title'],url=s['url'],publisher=text(s.get('publisher',s.get('publisher_type',s.get('authority',urlsplit(s['url']).netloc)))),topic=text(s.get('category',s.get('type','World' if catalog=='world' else 'Clubs' if catalog=='club' else 'Reference'))).capitalize(),language=text(s.get('languages',s.get('language',['en']))),audience=text(s.get('audience','Everyone')),authority=text(s.get('authority',s.get('publisher_type','Research source'))),access=text(s.get('access','Public source; platform restrictions may apply' if catalog=='club' else 'See source')),status=status,version=text(s.get('versionDate',s.get('date_or_version',s.get('source_date_or_version',s.get('published_date'))))),date=text(s.get('versionDate',s.get('date_or_version',s.get('source_date_or_version',s.get('published_date')))) or s.get('checkedAt',s.get('verified_at',s.get('checked_on',s.get('retrieved_at','2026-10-02'))))),checkedAt=s.get('checkedAt',s.get('verified_at',s.get('checked_on',s.get('retrieved_at','2026-10-02')))),note=' · '.join(filter(None,[text(s.get('summary',s.get('description',s.get('evidence_note')))),verify,text(s.get('notes',s.get('caveats',s.get('freshness'))))])),rights=text(s.get('rights',s.get('usage_license_constraints',s.get('licence','No reuse permission established; link to original')))),jurisdiction=text(s.get('country',s.get('region',s.get('geography','See source')))),sourceRecords=[{'catalog':catalog,**s}]))
# Surface every merged record's differing verification and rights instead of silently choosing the first.
for row in rows:
 if len(row['sourceRecords'])>1:
  states=[]
  for s in row['sourceRecords']:
   state=text(s.get('verification',s.get('verification_status',s.get('verification_method',s.get('access_method')))))
   if state and state not in states:states.append(state)
  row['note']+=' · Catalog evidence: '+' | '.join(states)
  if any('conflict' in x.lower() for x in states):row['status']='Snapshot conflict'
  if any('login' in x.lower() for x in states):row['status']='Restricted'
def refs(cat,ids):return list(dict.fromkeys(aliases[f'{cat}:{i}'] for i in ids))
article_alias={'start-with-a-club':'first-session','equipment-fit':'equipment','passing-receiving':'passing','rules-and-version-guide':'rules','safe-practice-and-emergency-plans':'safety'}
arts=[]
for a in c['chapters']:
 arts.append(dict(id=article_alias.get(a['id'],a['id']),title=a['title'],category=a['category'],summary=a['summary'],sections=[dict(heading=s['heading'],body=s['text'].replace('Do not rehost or publish identifiable coaching clips by default.', 'Players and their guardians should know who can view an identifiable coaching clip.')) for s in a['sections']],sourceIds=refs('coaching',a['sourceIds']),related=[article_alias.get(i,i) for i in a['related']]))
reader_caveats = {
 'equipment-and-pool-compliance': 'Use the dimensions in the applicable rulebook. A federation introduction can describe the pool in more general terms.',
 'rules-and-version-guide': 'A translated edition may predate the rules in force for the event. Check the edition named by the organisers.',
 'safe-practice-and-emergency-plans': 'Freediving material concerns a different setting. The club and pool determine the emergency procedures for hockey.',
 'concussion-and-return-to-play': 'Check the federation and edition named in each policy. Older guidance may still appear alongside newer releases.',
}
rule_lessons = {'rules-and-version-guide': [('Find the rule that governs the decision',
                              'The February 2025 CMAS Rules of Play combine the former playing-area and game-rules volumes. For a question about '
                              'timekeeping, look at the game clock provisions. In edition 13, during the last two minutes of a match, breaks in play '
                              'stop the clock except after a goal. For team entry, event administration or officials’ duties across a competition, '
                              'consult the tournament regulations and the organiser’s bulletin as well.'),
                             ('Check national adoption and local exceptions',
                              'New Zealand’s referee notice distinguishes the national federation meeting in October 2024 from CMAS board approval '
                              'in February 2025. In the French manuals, a provision prefixed Fr can sit alongside an international clause with the '
                              'same number. Check the event, edition and prefix before quoting a measurement or asking a referee to apply a '
                              'decision.')],
 'referee-pathway': [('Follow one qualification from study to sign-off',
                      'The Wellington Level 1 course puts rules manuals alongside instruction on setup, signals, restarts and the different '
                      'officials’ jobs. Its 2021 standard separates theory, practical training, game experience and assessment. The status of each '
                      'requirement matters. A recommendation to practise a skill is different from a minimum number of theory or game sessions.'),
                     ('Ask who may supervise each role',
                      'A provisional official may assist before being signed off to work independently. Water referees observe play and communicate '
                      'what they see. The chief referee coordinates the restart, while timing and scoring have their own responsibilities. The US '
                      'training site separates its basic rules course and test from the Level 1 through Level 3 materials.')],
 'fouls-signals-and-interpretations': [('Follow the information from the water to the deck',
                                        'The French advantage sheet asks the water referee to tell the chief referee when an advantage is in '
                                        'progress. Its attacking example follows play into the five-metre area. Letting the attack develop can '
                                        'preserve the scoring opportunity while leaving a serious infringement to be addressed when play stops.'),
                                       ('Read the signal and the sanction separately',
                                        'The British downloads include a signals chart and a separate time-penalty table. One helps an observer '
                                        'interpret the officials’ gestures. The other helps officials apply the appropriate sanction. In the '
                                        'Wellington signals course, a restart after a goal has its own setup. Read the officials’ positions and the '
                                        'direction of play as well as the hand signal.')],
 'equipment-and-pool-compliance': [('Inspect the playing surfaces',
                                    'The CMAS inspection sheet printed v1.1 June 2024 distinguishes the visible playing surface of a stick from the '
                                    'concealed palm area and handle markings. It shows a minimum radius of ten millimetres around corners of the '
                                    'stick perimeter. A glove’s reinforcement must also be free from rigid or sharp material. Check the whole '
                                    'combination worn on the playing hand.'),
                                   ('Check the venue against the event rules',
                                    'French volume one covers the playing area, goals, personal equipment and officials. It prints domestic and '
                                    'international provisions side by side. For shallow pools the French depth provision names the national '
                                    'competition decision-maker. Use the clause for the competition being organised when checking the pool or '
                                    'interpreting how a side barrier changes the playing area.')],
 'safe-practice-and-emergency-plans': [('Assign the jobs before anyone enters the water',
                                        'The French RIFAHS course assesses communication between players, bringing an injured person to safety and '
                                        'managing the other players when the game stops. Its later units look at how responders divide tasks, '
                                        'continue observing the injured player and pass information to emergency services. At a club practice, '
                                        'identify the designated rescue cover, pool emergency plan and person who contacts help.'),
                                       ('Keep breath-holding out of performance targets',
                                        'The Australian Institute of Sport describes loss of consciousness underwater as a risk of deliberate '
                                        'breath-hold training. Keep practices supervised. Never practise breath-holding alone or hyperventilate, and '
                                        'avoid duration targets. Players must be free to surface whenever they need to. Time spent underwater in a '
                                        'filmed match is an observation about that match, not a prescription for another player.')],
 'concussion-and-return-to-play': [('Recognise a suspected injury during play',
                                    'The CMAS sheet marked V1-2023 distinguishes signs a teammate or official might observe from symptoms the player '
                                    'reports. Difficulty swimming or getting out of the pool and sensitivity to light are different kinds of '
                                    'information. Symptoms can be delayed. Officials are directed to stop play, assist removal and summon trained '
                                    'pool or medical personnel.'),
                                   ('Separate the incident report from return clearance',
                                    'Under the tournament policy, the incident belongs on the game sheet and must be reported to the technical '
                                    'delegate. A player removed for a suspected concussion needs medical clearance acceptable to that delegate '
                                    'before returning in the same tournament. The sheet includes questions about the game, but the answers do not '
                                    'authorise a player to return.')],
 'fitness-and-evidence': [('Read an injury survey with its denominator',
                           'The injury study collected retrospective questionnaires over two months and excluded 29 incomplete responses. Players '
                           'attributed 43.5 per cent of the injuries they reported to player contact. That percentage describes the distribution of '
                           'reported injuries. It does not give the chance that an individual player will be injured in their next match.'),
                          ('Compare a measured interval with a remembered one',
                           'The submersion study timed only sequences in which the observers could see the player go down and come back up. A camera '
                           'cut could hide either endpoint. Players and aquatics directors also estimated time underwater. The authors compared '
                           'those estimates with filmed play. Neither an average nor the longest visible sequence is a safety limit. Never practise '
                           'breath-holding alone, hyperventilate or set duration targets.')],
 'safeguarding-and-clean-sport': [('Find the club contact who handles the issue',
                                   'The British Octopush Association asks an informed parent or guardian to complete its registration declaration '
                                   'for an under-eighteen player. It names committee members, coaches and referees among the volunteers covered by '
                                   'background checks. Follow the club and association routes for submitting paperwork and raising a welfare '
                                   'concern.'),
                                  ('Choose the right anti-doping resource',
                                   'CMAS directs athletes and support personnel to its education programme and public webinars. The Athlete Hub '
                                   'provides learning resources. REVEAL provides a way to report information. For questions about a substance or '
                                   'method, look up the WADA list in force for the relevant date. CMAS rules separately explain consequences for a '
                                   'team and for an individual athlete.')]}
for a in r['wiki_sections']:
 arts.append(dict(id=article_alias.get(a['slug'],a['slug']),title=a['title'],category='Safety' if any(x in a['slug'] for x in ['safe','concussion','fitness']) else 'Rules',summary=a['intro'],sections=[dict(heading=heading,body=body) for heading,body in rule_lessons[a['slug']]]+([dict(heading='Using this guidance',body=reader_caveats.get(a['slug'], a['caveat']))] if a.get('caveat') else []),sourceIds=refs('rules',a['source_ids']),related=['rules','equipment','safety']))
arts.append(dict(id='timber-whales',title='UNBC Timber Whales',category='Clubs',summary=t['original_profile_text']['short'],sections=[dict(heading='Club profile',body=t['original_profile_text']['wiki']),dict(heading='Fall 2026 · source freshness',body=t['original_profile_text']['freshness_banner']),dict(heading='People and continuity',body='The public website lists 20 players and staff without a roster date. Current membership and 2026 leadership are unconfirmed. A leadership transition in 2025 is historical; no roster names or identities inferred from photos are published here.'),dict(heading='Schedule exceptions',body='Times are local to Prince George. An exact season end and holiday cancellations are not established; confirm with the club before visiting.')],sourceIds=refs('club',['club_home','club_team','fall_2026_schedule','club_prices','city_aquatics','nugss_status','unbc_history','leadership_2025','agm_2026']),related=['first-session','world-guide','history']))
places=[]
for a in w['representative_locations']:
 co=a['coordinates'] or {}
 places.append(dict(id='timber-whales' if 'timber' in a['name'].lower() else a['id'],name=a['name'],country=a['country'],region=a['continent'],lat=co.get('latitude'),lon=co.get('longitude'),precision=a['coordinate_precision'] + (' · unpinned' if not co else ''),description=' · '.join(filter(None,[a['city'],a['venue_or_area'],a['status'],('The listed town and current practice pool may differ.' if a['id']=='gb-southsea' or (a['notes'] or '').startswith('Do not substitute') else a['notes'])])),url=a['website'] or a['evidence_urls'][0],sourceIds=refs('world',a['source_ids']),metadata=a))
for a in w['national_organizations']:
 places.append(dict(id='nation-'+a['country_code'].lower(),name=a['hockey_organization'] or a['umbrella_organization'],country=a['country'],region='National organizations',lat=None,lon=None,precision='National organization · unpinned',description=a['status']+' · '+a['note'],url=next(x['url'] for x in rows if x['id']==refs('world',a['source_ids'])[-1]),sourceIds=refs('world',a['source_ids']),metadata=a))
co=t['practice']['coordinates']['value']
places.append(dict(id='timber-whales',name='UNBC Timber Whales',country='Canada',region='North America',lat=co['latitude'],lon=co['longitude'],precision='Municipality-linked venue point; not separately surveyed',description='Canfor Leisure Pool, Prince George. Fall 2026 schedule from the 12 September club announcement; confirm exceptions before visiting.',url='#/',sourceIds=refs('club',['fall_2026_schedule','city_aquatics','city_map']),metadata={'practice':t['practice']}))
# Prefer the club-specific municipality-linked point and dated schedule to older national listing.
for p in places:
 if p['id']=='timber-whales':
  co=t['practice']['coordinates']['value'];p.update(lat=co['latitude'],lon=co['longitude'],precision='Municipality-linked venue point; not separately surveyed',description='Canfor Leisure Pool, Prince George. Fall 2026 schedule from 12 September club announcement; older CUGA venue is historical.',url='#/',metadata={'practice':t['practice']})
for a in arts:a['related']=[x for x in a['related'] if x!=a['id']]
out='// Generated by scripts/import_research.py; edit original catalogs or importer.\nimport type { Article, Resource, Place } from "./data";\n'
for name,typ,obj in [('importedResources','Resource[]',rows),('importedArticles','Article[]',arts),('importedPlaces','Place[]',places)]:out+=f'export const {name}: {typ} = '+json.dumps(obj,ensure_ascii=False,indent=2)+';\n'
out+='export const researchStats = '+json.dumps(dict(sourceRecords=211,uniqueResources=len(rows),chapters=14,wikiSections=8,nationalOrganizations=29,representativeLocations=27))+';\n'
(ROOT/'src/research-data.ts').write_text(out)
(ROOT/'research/import-aliases.json').write_text(json.dumps(aliases,indent=2))
print(len(rows),'unique resources;',len(arts),'imported articles;',len(places),'places')
