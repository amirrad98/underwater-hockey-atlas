"""Apply editor-reviewed provider descriptions consistently at every placement."""

import re
from urllib.parse import urlsplit
from build_media_inventory import ROOT, read, save

def publish(rows):
    evidence=read(ROOT/"docs/evidence/video-descriptions.json")
    for row in rows:
        for item in row["media"]:
            if item.get("embedUrl"):
                key=urlsplit(item["embedUrl"]).path.rsplit("/",1)[1]
                review=evidence[key]
                item["subject"]=review["summary"]
                item["titleOnly"]=review["titleOnly"]
                if review["descriptionKind"]=="unavailable":
                    item["playbackNote"]=review["providerResponse"]
            elif item.get("provider")=="CMAS TV" and item["decision"]=="watch card":
                court,day=re.search(r"Court (\d+) Day (\d+)",item["title"]).groups()
                item["subject"]=(f"The 2026 Asian Championship replay follows court {court} on day {day}. "
                                 "Playback may require a CMAS TV account.")

if __name__=="__main__":
    source=ROOT/"docs/evidence/media-inventory.json"
    rows=read(source)
    publish(rows)
    save(source,rows)
