"""Collect public archive and programme metadata in a scratch directory for editorial review."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import urlencode, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ALTERNATES = {
    "science-co2": "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=3120387&retmode=xml",
    "core-pucks": "https://web.archive.org/web/20240909151036id_/https://coreuwhgear.com/en/product/6x-underwater-hockey-puck/",
    "excluded-1": "https://web.archive.org/web/20220328203735id_/https://myoctopush.com/",
    "excluded-2": "https://web.archive.org/web/20200807092342id_/http://www.bentfishusa.com:80/",
    "excluded-3": "https://web.archive.org/web/20150517051607id_/http://www.hockeysub.com:80/",
    "boa-intro": "https://www.gbuwh.co.uk/page/coaching",
    "excluded-5": "https://www.sausgear.com/",
}

def fetch(url):
    p = subprocess.run(["curl", "--compressed", "-LsS", "--max-time", "30", "-w", "\n%{http_code} %{url_effective}", url], capture_output=True)
    body, _, meta = p.stdout.rpartition(b"\n")
    status, _, effective = meta.decode().partition(" ")
    return body, dict(url=url, checkedAt=datetime.now(timezone.utc).isoformat(), http=int(status or 0), finalUrl=effective)

def write(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")

def archive(row, destination):
    folder = destination / row["id"]
    folder.mkdir(exist_ok=True)
    attempts = []
    snaps = {}
    for service, params in [
        ("https://archive.org/wayback/available", {"url":row["source"]}),
        ("https://web.archive.org/cdx/search/cdx", {"url":row["source"], "output":"json", "filter":"statuscode:200", "limit":"-5"}),
    ]:
        body, obs = fetch(service + "?" + urlencode(params))
        try:
            result = json.loads(body)
            if isinstance(result, dict):
                closest = result["archived_snapshots"].get("closest")
                if closest:
                    ts = closest["timestamp"]
                    snaps[ts] = closest["url"].split(ts + "/", 1)[1]
            elif result:
                for record in result[1:]:
                    item = dict(zip(result[0],record))
                    snaps[item["timestamp"]] = item["original"]
            obs.update(result="Archive index", evidence=json.dumps(result))
        except (ValueError,KeyError):
            obs.update(result="Archive index unavailable")
        attempts.append(obs)
    urls = []
    if snaps:
        ts = max(snaps)
        urls.append("https://web.archive.org/web/" + ts + "id_/" + snaps[ts])
    if row["id"] in ALTERNATES:
        urls.append(ALTERNATES[row["id"]])
    for i,url in enumerate(urls):
        body, obs = fetch(url)
        obs["result"] = "Retrieved for identity review" if obs["http"] == 200 else "Unavailable"
        attempts.append(obs)
        if body:
            (folder / str(i)).write_bytes(body)
    write(folder / "attempts.json", attempts)

def description(item, destination):
    key = urlsplit(item["embedUrl"]).path.split("/")[-1]
    out = destination / (key + ".json")
    if out.exists() and json.loads(out.read_text()).get("description") is not None:
        return
    youtube = "youtube" in item["embedUrl"]
    url = "https://www.youtube.com/watch?v="+key if youtube else "https://vimeo.com/api/oembed.json?"+urlencode({"url":item["url"]})
    body, obs = fetch(url)
    if youtube and obs["http"] == 429:
        body, obs = fetch("https://www.youtube.com/live/" + key)
    try:
        if youtube:
            page = body.decode()
            data = json.JSONDecoder().raw_decode(page.split("ytInitialPlayerResponse = ",1)[1])[0]
            video = data.get("videoDetails", {})
            if video.get("videoId") != key:
                raise ValueError(data.get("playabilityStatus",{}).get("reason","Video details unavailable"))
            obs.update(description=video["shortDescription"],title=video["title"])
        else:
            profile = json.loads(body)
            obs.update(description=profile["description"],title=profile["title"])
    except (ValueError,IndexError,KeyError) as error:
        obs.update(description=None, error=str(error))
    write(out,obs)

if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode",choices=["archive","description"])
    parser.add_argument("destination",type=Path)
    args=parser.parse_args()
    args.destination.mkdir(parents=True,exist_ok=True)
    rows=json.loads((ROOT/"docs/evidence/media-inventory.json").read_text())
    if args.mode=="archive":
        items=[r for r in rows if r["inspection"]!="source or publisher document inspected"]
    else:
        items={urlsplit(m["embedUrl"]).path:m for r in rows for m in r["media"] if m.get("embedUrl")}.values()
    job=archive if args.mode=="archive" else description
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(lambda item:job(item,args.destination),items))
