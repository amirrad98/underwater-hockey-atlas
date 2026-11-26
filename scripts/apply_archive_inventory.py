"""Apply the round-two Chromium archive observations and reviewed asset decisions."""

import argparse
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urljoin

from build_media_inventory import picture, video, read, save, ROOT
from place_source_media import apply_placements

# Image indexes refer to document.images in the recorded raw snapshot, in document order.
IMAGES = {
    "bentfish": {1:"BentFish Armoury storefront artwork"},
    "cmas-hockey": {**{i:f"CMAS underwater hockey homepage gallery photograph {i}" for i in range(1,6)},6:"Breda Argonauta underwater hockey tournament notice",7:"2027 elite world championship notice",**dict.fromkeys(range(8,18),"")},
    "cmas-calendar": {1:"2027 elite underwater hockey world championship notice"},
    "cmas-clean-sport": {1:"ITA Reveal reporting service", 2:"CMAS clean sport education series",3:"July ITA webinar announcement",4:"CMAS anti-doping activity infographic"},
    "cmas-america-2024":{2:"First Americas club cup emblem",3:"Medellín club cup results",4:"Men’s club cup standings",5:"Women’s club cup standings",6:"Medellín club cup event announcement",13:"2018 Quebec world championship coverage"},
    "tssf-hockey": {2:"Federation photograph illustrating its introduction to underwater hockey"},
    "sa-gear": {2:"Mike wearing the numbered pieces of underwater hockey equipment"},
    "core-pucks": {**dict.fromkeys(range(1,9),""),9:"Second view of the Soft M-Type stick"},
    "excluded-1": dict(zip(range(3,26,2), ["Royal blue Evolution shirt","Peach Evolution shirt","Grey Evolution shirt","Pink Statue of Liberty shirt","Red Statue of Liberty shirt","Octopush shirt","Breier C8 fins","Breier SG fins","Breier C5 fins","Breier EG fins","MyOctopush fundraising illustration","MyOctopush design submission illustration"])),
    "excluded-2":dict.fromkeys([2,4,6,10,20,22,24,26],""),
    "excluded-3":{14:"French world champions feature",16:"HockeySub demonstration and training announcement",17:"Underwater hockey training bag"},
}
GAPS={"boa-intro":"Publisher directs readers to member sign-in. The public coaching scheme describes qualifications but does not contain this course.", "excluded-5":"No snapshot for the supplier domain. The www publisher address failed as well. The supplier directory identifies the former site but does not reproduce it."}

def apply(folder, base=None):
    ledger=ROOT/"docs/evidence/media-inventory.json"
    rows=read(base or ledger)
    by_id={e["id"]:e for e in rows}
    for path in sorted(folder.iterdir()):
        id=path.name
        if id not in by_id:continue
        row=by_id[id]
        if any(a.get("round")==2 for a in row["attempts"]):
            # Add subsequent successful archive-index checks without replacing their earlier outcomes.
            for a in read(path/"attempts.json")[:2]:
                if a["http"]==200 and not any(v["url"]==a["url"] and v.get("http")==200 for v in row["attempts"]):
                    row["attempts"].append(dict(a,round=2))
            continue
        attempts=read(path/"attempts.json")
        for a in attempts:a["round"]=2
        row["attempts"].extend(attempts)
        if id in GAPS:
            row["accessDecision"]=GAPS[id]
            continue
        index=int(id in {"core-pucks","excluded-1","excluded-2","excluded-3","science-co2"})
        a=attempts[2+index]
        assert a["http"]==200,(id,a)
        body=(path/str(index)).read_bytes()
        a.update(result="equivalent body",sha256=hashlib.sha256(body).hexdigest())
        match=re.search(r"/web/(\d{14})",a["finalUrl"])
        if match:a["snapshot"]=match[1]
        row["inspection"]="archived source inspected" if match else "publisher equivalent inspected"
        publisher=read(ROOT/"content/entries"/(id+".json"))["attribution"]["publisher"]
        if body.startswith(b"%PDF"):
            labels={"ffessm-vol0":"French edition 13, September 2025, 46 pages","fipsas-circular-2025-26":"2025–26 FIPSAS circular, 120 pages; hockey section begins on page 85","wa-junior-coaches":"UWHWA junior coach guidelines v2.3, 14 January 2024, 12 pages"}
            a["evidence"]=labels[id]
            if id=="ffessm-vol0":
                successor=list(row["media"])
                for p,m in enumerate(successor,32):
                    row["media"].append(picture(row["source"]+"#page="+str(p),m["title"]+" (September 2025)",publisher))
            if id=="wa-junior-coaches":row["media"].append(picture(row["source"]+"#page=11","Coaching skills and knowledge pyramid",publisher))
            continue
        dom=read(path/(str(index)+".json"))
        a["evidence"]=dom["title"] if id!="science-co2" else "NCBI PubMed XML record PMID 3120387, Carbon dioxide response and breath-hold times in underwater hockey players"
        selected=IMAGES.get(id,{})
        row["excludedDecorativeOrUnrelated"]+=len(dom["images"])-len(selected)
        original=a["finalUrl"].split("id_/")[-1]
        for i,label in selected.items():
            u,alt,link=dom["images"][i]
            row["media"].append(picture(urljoin(original,u),label or alt,publisher))
        backgrounds = {
            "cmas-regulations": ["A cap-wearing player surfaces near the pool edge", "Two players reach along the pool floor towards a pink puck", "Players wearing fins and caps beside the pool wall"],
            "core-pucks": ["Detail of the embossed Core equipment branding"],
            "excluded-1": ["Model wearing a blue underwater hockey evolution shirt"],
        }
        if id in backgrounds:
            urls=list(dict.fromkeys(urljoin(original,style.split('"')[1].rstrip(");"))
                                    for style in dom["styles"] if style.startswith('url("') and "300x300" not in style))
            if id=="cmas-regulations":
                labels={"hockey_regulations.webp":backgrounds[id][0],"hockey_how_it_work.webp":backgrounds[id][1],"hockey_how_it_work_2.webp":backgrounds[id][2]}
                captions=[labels[u.rsplit("/",1)[-1]] for u in urls]
            else:
                captions=backgrounds[id]
            for u,caption in zip(urls,captions,strict=True):
                row["media"].append(picture(u,caption,publisher))
        if id=="cmas-hockey":
            row["media"].append(picture("https://www.cmas.org/media/com_allvideoshare/videos/2026-07/hokey.jpg","Shared cover for the Asian Championship court broadcasts",publisher))
            for u,t in dom["links"]:
                if u and t and "/livestream/video/" in u:
                    day,court=re.search(r"Day (\d) Court (\d)",t).groups()
                    original=next(m for m in by_id["cmas-tv"]["media"] if m["type"]=="video" and f"Court {court} Day {day}" in m["title"])
                    row["media"].append({**original,"sourceLink":u})
        if id=="cmas-clean-sport":
            for key,title,summary in [
                ("UmTpHy9oJc8","ADAMS 3.0 whereabouts module","WADA introduces the whereabouts module in its ADAMS athlete-management system."),
                ("sWhudwnE3Fg","WADA doping control video","WADA introduces athletes to doping control in this film linked by the federation."),
                ("94LQnX9uHdE","Register for WADA e-learning","The federation links this walkthrough for athletes creating a WADA e-learning account.")]:
                row["media"].append(video("YouTube","https://www.youtube.com/watch?v="+key,title,summary,"embed",embedUrl="https://www.youtube-nocookie.com/embed/"+key))
    apply_placements(rows)
    save(ledger,rows)

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument("observations",type=Path)
    parser.add_argument("--base", type=Path, help="Inventory before the archive review")
    args=parser.parse_args()
    apply(args.observations,args.base)
