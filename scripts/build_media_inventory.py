"""Build the source media ledger from the inspect_source_media Chromium observations.

Pass the observation root containing obs/, follow-up captures, channel.json, player/,
the reviewed PDF index, Commons imageinfo and the gallery/reel observations.
The ledger is the durable snapshot; raw source bodies are never published.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parents[1]
REFUSAL = 'not reusable: all rights reserved / no licence found'
SOURCE = '#/atlas/wiki/source/'


def read(path):
    return json.loads(path.read_text())


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')


def clean_url(url):
    if url.startswith('file:'):
        return 'archived publisher document'
    return url.split('#')[0]


def content_kind(o):
    if o.get('format') == 'pdf':
        return 'PDF'
    title = o.get('title', '')
    text = o.get('text', '').strip()
    if (o.get('status', 999) < 400 and len(text) > 80
            and not re.search(r'just a moment|bot verification|^login|sign in - google|access denied|verify you are human', title, re.I)
            and not (len(text) < 500 and re.search(r'enable javascript|human verification|request access', text, re.I))):
        return 'HTML'
    return 'unavailable'


def picture(url, title, publisher):
    return dict(type='image', url=url, provider=publisher, title=title, subject=title,
                licence='No asset-specific reuse permission identified', decision=REFUSAL)


def decorative(i, entry):
    name = unquote(urlsplit(i['url']).path).lower()
    alt = i['alt'].lower()
    if entry in {'city-map','ubc-geocode','stalbans-geocode','wada-list','uwh-injury-study-2024','science-hemoptysis','uwhref-l3-assessment'}:
        # Map tiles, neighbouring landmarks, institutional chrome and related-publication teasers.
        return True
    if entry.startswith('treatise-fouls-'):
        return not re.search(r'51|61|71|81|91', name.split('/')[-1]) or 'sprite' in name
    if i['width'] and i['width'] <= 12:
        return True
    return bool(re.search(r'logo|sprite|favicon|avatar|icon[_./-]|loader|/vt$|/vt/|/maps/|/tiles/|spotlight-poi|marker|locat.*-map|/emoji|payment|paypal|facebook|instagram\.svg|twitter|youtube\.svg|pinterest|bluesky|syndication|/pixel|clear1x1|transparent\.|googletag|ytimg\.com|yt3\.|profile picture|sponsor|powered by|preload|euro options|howarth timber|sheffield international venues|nottingham building society|seal_volusion|springernature|loading|waiting\.\.\.', name+' '+alt, re.I)
                or re.search(r'i\.ytimg\.com|maps\.google|gstatic\.com|gravatar\.com|servedbyadbutler|doubleclick\.net',i['url'])
                or alt in {'facebook','instagram','twitter','home','menu image','bentfish','shopping cart','preload image'})


def video(provider, url, title, summary, decision='watch card', **extra):
    return dict(type='video', provider=provider, url=url, title=title, subject=summary,
                licence='External playback on publisher’s service', decision=decision, **extra)


def channel_videos(r):
    for v in read(r/'channel.json'):
        vid=v['url'].split('v=')[-1].split('&')[0]
        p=read(r/'player'/(v['url'].split('v=')[-1]+'.json'))
        title=p['title'] or v['label']
        desc=p['description']
        if re.search(r'apnée|nage avec palmes|finswimming|rugby subaquatique|tir sur cible', title, re.I):
            continue
        chapters=[s.strip() for s in desc.splitlines() if re.match(r'^\d{1,2}:\d{2}',s.strip())]
        if chapters:
            summary='The broadcast lists these chapter markers: ' + ' · '.join(chapters[:3]) + '.'
        else:
            summary='The programme is identified by its broadcast title only.'
        yield video('YouTube','https://www.youtube.com/watch?v='+vid,title,summary,'embed',
                    embedUrl='https://www.youtube-nocookie.com/embed/'+vid)


def build(r):
    club=read(ROOT/'public/club/manifest.json')
    approved={v['sourceUrl'].split('/v1/')[0]:v for group in ['photos','portraits','logos'] for v in club[group]}
    pdf=read(r/'pdf-index.json')
    reels=read(r/'reel-notes.json')
    reel_text=dict(zip(['DfQ9bdRB9Yd','DfPvhr0MO-k','DdsCyDfP08f','DdqL_sENtdr','DYgBTDwp0S-'],[
        ('Three-on-three practice','The club describes footage from its last three-on-three practice.'),
        ('Timberhorses warm-up','The team calls its warm-up the Timberhorses and tags the reel as a warm-up.'),
        ('Watching the TimberWhales','The club presents a spectator’s view of the TimberWhales and tags GoPro.'),
        ('Back at practice','The club announces the return of practices and invites new members to try a session.'),
        ('Canadian nationals 2026','The team describes its second nationals appearance and reports scoring in every game.')]))
    pdf_labels=read(ROOT/'scripts/media_pdf_labels.json')
    rows=[]
    for f in sorted((ROOT/'content/entries').glob('*.json')):
        e=read(f);id=e['id'];source=e['attribution']['url'];publisher=e['attribution']['publisher']
        attempts=[];docs={};assets={};excluded=0
        def add(m):
            assets.setdefault((m['type'],m['url']),m)
        for folder in ['obs','review','extra','more','recovered','archobs','last']:
            p=r/folder/f.name
            if not p.exists():continue
            for o in read(p):
                kind=content_kind(o)
                observed=clean_url(o.get('finalUrl',o['url']))
                attempts.append(dict(url=observed,checkedAt=o['checkedAt'],http=o.get('status'),result=kind,
                                     evidence=(o.get('title') or (o.get('error','').splitlines() or [''])[0] or kind)[:170]))
                if kind!='unavailable':
                    docs[observed]=(kind,o,folder)
        for v in e.get('embeds',[]):
            add(video(v['provider'].title(),v['watchUrl'],v['title'],v['summary'],'embed',embedUrl=v['embedUrl']))
        if id=='uwhnews':
            for v in channel_videos(r):add(v)
        for kind,o,folder in docs.values():
            if kind=='PDF':
                continue
            for i in o['images']:
                url=i['url']
                if decorative(i,id) or not url.startswith('https://') and not url.startswith('http://'):
                    excluded+=1;continue
                a=approved.get(url.split('/v1/')[0])
                if a:
                    if a['src'].startswith('club/club-logo'):
                        excluded+=1;continue
                    add(dict(type='image',provider=publisher,url=a['sourceUrl'],title=a['id'],subject=a['caption'],alt=a['alt'],
                             licence='TimberWhales project permission • public/club/RIGHTS.txt',credit=a['credit'],file=a['src'],decision='existing permitted club file'));continue
                title=i.get('caption') or i['alt']
                if not title or title.lower() in {'picture','image'}:
                    title=unquote(urlsplit(url).path.split('/')[-1])[:95]
                    if not title or len(title)>75 or re.fullmatch(r'[\w~.%_-]{27,}',title):
                        title='Uncaptioned image on '+e['title']
                if 'cdninstagram' in url or 'fbcdn.net' in url:
                    url=url.split('?')[0]
                add(picture(url,title,publisher))
            for l in o['links']:
                u=l['url']
                match=re.search(r'instagram\.com/(?:[^/]+/)?reel/([\w-]+)',u)
                if match and match[1] in reels:
                    title,summary=reel_text[match[1]]
                    add(video('Instagram','https://www.instagram.com/reel/'+match[1]+'/',title,summary))
                if 'tv.cmas.org/sportitem/' in u and l['label']:
                    add(video('CMAS TV',u,l['label'],'CMAS lists this court replay in its age-group championship schedule. Playback may require an account.'))
                if id=='tasmania' and '.mp4' in u:
                    buzzer='buzzer' in u
                    add(video('Underwater Hockey Tasmania',u,'Timing system buzzer sounds' if buzzer else 'Underwater Hockey Tasmania promo',
                              'The association introduces the buzzer sounds for each grade.' if buzzer else 'The association presents its promotional film and credits Angus Ashton.'))
        if any(kind=='PDF' for kind,_,_ in docs.values()):
            for obj,v in pdf[id].items():
                subject=pdf_labels[v['digest']]
                if subject:
                    u=source+'#page='+str(v['page'])
                    m=picture(u,subject,publisher);m['object']=int(obj)
                    assets['pdf',obj]=m
                else:excluded+=1
        if id.startswith('ckpg-'):
            add(video('CKPG Today',source,e['title'],e['summary']))
        if id=='club-gear':
            for l in read(r/'obs'/f.name)[-1]['links']:
                if 'ca3f1f_2b7d5abaf1e647aa942fc99ce924c3e0/' in l['url']:
                    add(video('UNBC TimberWhales',l['url'],'Goal at the 2024 nationals','The club introduces this clip as a goal scored by a TimberWhales player at the May 2024 nationals.'))
        if id=='club-home':
            gallery=read(r/'gallery-verified.json')
            urls=[u for x in gallery for u in x['videos']]
            for item in gallery:
                key=item['img'].split('/media/')[-1].split('f00')[0]
                u=next(u for u in urls if key in u)
                add(video('UNBC TimberWhales',u,'2023–2024 gallery, clip '+str(item['n']),
                          {2:'Swimmers move above a marked pool lane while a player reaches along the bottom.',8:'A submerged camera looks along the lane markings toward swimmers in the distance.',10:'The camera looks across the surface toward teammates lined up at the edge of the pool.',16:'The club also identifies this underwater clip as a goal by a teammate at the May 2024 nationals.',22:'The team lines up shoulder to shoulder at the edge of the pool wearing masks and snorkels.',29:'A group runs from the beach into open water with mountains across the bay.'}[item['n']]))
        rows.append(dict(id=id,source=source,inspection='source or publisher document inspected' if docs else 'access gap',
                         attempts=attempts,excludedDecorativeOrUnrelated=excluded,media=list(assets.values())))
    supplemental_images(rows,r)
    return rows


# Supplemental illustrations from file-specific Commons records. Each is independent
# of the publisher of the entry it illustrates.
COMMONS = {
    '110319-G-EM820-484 (5579720037).jpg': ('atlantis-strike','approach','A player dives headfirst between two dark pool lines, stick out in front.',
        'A Coast Guard Academy player swims toward the centre of the pool during a game in March 2011.'),
    'AnnotatedOctopushPlayer.png': ('italian-manual','player-equipment','Seven numbered callouts point to a swimmer’s mask, cap, snorkel, fin, stick, puck and glove.',
        'Equipment in use, with callouts from the headgear to the puck and playing hand.'),
    'Glove-stick-puck.jpg': ('tuha-equipment','glove-stick-puck','A black gloved hand holds a short white stick beside a pink puck.',
        'The short stick, glove and weighted puck together on the pool floor.'),
    'OctopushTwoPlayers28092009.JPG': ('chicago-drills','contested-puck','Two players reach down with their sticks toward one puck on the tiled floor.',
        'Players contest possession at the 2009 university nationals in Bangor.'),
    'Technisub Ala Swimming Fins with Coloured Fin Grips.jpg': ('breier','fins-and-grips','Two black fins lie side by side with yellow and red fin grips displayed on the blades.',
        'Technisub Ala fins with separate grips laid out for comparison.'),
    'UWH mask.jpg': ('tuha-beginners','mask','A black diving mask has two clear lenses and an adjustable strap.',
        'A twin-lens, low-volume mask used in underwater hockey.'),
    'UnderwaterHockeyEquipment.JPG': ('club-gear','kit','Fins, cap, mask, snorkel and glove arranged together.',
        'An example of personal playing kit. The white cap has a perforated ear guard.'),
}


def supplemental_images(rows,r):
    from html import unescape
    from PIL import Image
    pages=read(r/'commons.json')['query']['pages']
    for p in pages.values():
        name=p['title'].removeprefix('File:')
        id,slug,alt,caption=COMMONS[name]
        info=p['imageinfo'][0];meta=info['extmetadata']
        def field(key):
            return unescape(re.sub('<[^>]+>', '',meta.get(key,{}).get('value',''))).strip()
        credit=field('Attribution') or field('Artist')
        if name.startswith('110319'):
            credit='Petty Officer 1st Class NyxoLyno Cangemi, U.S. Coast Guard'
        url=info['descriptionurl']
        with Image.open(r/(name+'.webp')) as im: width,height=im.size
        row=next(e for e in rows if e['id']==id)
        row['media'].append(dict(type='image',provider='Wikimedia Commons',url=url,title=name,subject=caption,
            origin='Supplemental Commons file',licence=field('LicenseShortName'),licenceUrl=field('LicenseUrl').replace('http:','https:') or url+'#Licensing',
            credit=credit,changes='Resized within 1152 × 1000 pixels and encoded as WebP without cropping.',alt=alt,
            width=width,height=height,file='media/'+id+'/'+slug+'.webp',decision='approved for addition'))


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('observations',type=Path)
    args=parser.parse_args()
    save(ROOT/'docs/evidence/media-inventory.json',build(args.observations))
