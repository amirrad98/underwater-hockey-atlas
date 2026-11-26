"""Project only approved presentation fields from the offline evidence ledger."""

import json
from pathlib import Path
from urllib.parse import urlsplit
from video_groups import group_title

ROOT = Path(__file__).resolve().parents[1]


def project():
    rows = json.loads((ROOT / "docs/evidence/media-inventory.json").read_text())
    rulebook = json.loads((ROOT / "content/entries/cmas-rules-v13.json").read_text())
    assignments = json.loads((ROOT / "scripts/referee_clauses.json").read_text())
    clauses = dict(line.split(" — ", 1) for section in rulebook["sections"]
                   for line in section.get("bullets", []) if " — " in line)
    referee_reviews = json.loads((ROOT / "docs/evidence/referee-clause-review.json").read_text())["programmes"]
    descriptions = json.loads((ROOT / "docs/evidence/video-descriptions.json").read_text())
    pages = {}
    records = {}
    for row in rows:
        source_route = "#/atlas/wiki/source/" + row["id"]
        for item in row["media"]:
            if item["decision"] not in {
                "embed",
                "watch card",
                "added",
                "existing permitted club file",
            }:
                continue
            card = {
                k: item[k]
                for k in (
                    "type",
                    "provider",
                    "title",
                    "subject",
                    "url",
                    "embedUrl",
                    "titleOnly",
                    "playbackNote",
                    "file",
                    "alt",
                    "width",
                    "height",
                    "licence",
                    "licenceUrl",
                    "changes",
                    "credit",
                )
                if k in item
            }
            programme = item.get("embedUrl", "").split("/")[-1]
            clause = assignments.get(programme, "")
            if clause[:1].isdigit():
                card["clause"] = clause
                card["clauseText"] = clauses[clause]
                card["showUploaderNote"] = referee_reviews[programme]["uploaderAddsDetail"]
            if item["type"] == "video":
                identity = urlsplit(item.get("embedUrl", "")).path.split("/")[-1]
                title = descriptions.get(identity, {}).get("providerTitle", item["title"])
                card["group"] = group_title(title, row["id"])
            key = str(len(records))
            records[key] = card
            for route in [
                source_route,
                *[p["route"] for p in item.get("placements", [])],
            ]:
                keys = pages.setdefault(route, [])
                identity = card.get("file") or card.get("embedUrl") or card["url"]
                if all(
                    (
                        records[k].get("file")
                        or records[k].get("embedUrl")
                        or records[k]["url"]
                    )
                    != identity
                    for k in keys
                ):
                    keys.append(key)
    return {"records": records, "pages": pages}


if __name__ == "__main__":
    (ROOT / "src/wiki/media-pages.json").write_text(
        json.dumps(project(), ensure_ascii=False, separators=(",", ":")) + "\n"
    )
