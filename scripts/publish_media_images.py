"""Apply the reviewed image placements and display credits to the media ledger."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PLACEMENTS = {
    "approach": ("read-the-strike", "drills/drill-start-first-outlet"),
    "player-equipment": (
        "equipment",
        "equipment-and-pool-compliance",
        "glossary/equipment-system",
        "start-here",
    ),
    "glove-stick-puck": (
        "equipment",
        "puck-control",
        "diy-boundaries",
        "resources/reference/chicago-equipment",
    ),
    "contested-puck": (
        "puck-control",
        "glossary/puck-control",
        "drills/drill-control-two-exits",
    ),
    "fins-and-grips": (
        "equipment",
        "equipment-care",
        "resources/reference/chicago-equipment",
    ),
    "mask": ("equipment", "first-session", "glossary/equipment-system"),
    "kit": ("first-session", "equipment", "wiki/category/equipment"),
}
REASONS = {
    "approach": "The dive shows the player’s body position and extended stick during the descent.",
    "player-equipment": "The numbered illustration shows how the pieces fit on a player.",
    "glove-stick-puck": "The photo shows the short stick in the protected hand beside the puck.",
    "contested-puck": "The photograph shows two players contesting possession along the bottom.",
    "fins-and-grips": "The fins and retaining grips illustrate the equipment mentioned in this guide.",
    "mask": "The twin-lens mask illustrates this basic part of a player’s kit.",
    "kit": "The laid-out cap, mask, fins, snorkel and glove illustrate personal playing kit.",
}


def publish(rows):
    manifest = json.loads((ROOT / "public/club/manifest.json").read_text())
    club = {m["src"]: m for group in ["photos", "portraits"] for m in manifest[group]}
    for e in rows:
        for m in e["media"]:
            if m["decision"] == "existing permitted club file":
                m["subject"] = m["subject"].replace(".. Undated", ". Undated")
            if e["id"] == "act-club" and "/GOPR" in m["url"]:
                m["subject"] = m["title"] = m["title"].replace("Illustration", "GoPro photograph", 1).replace("Publisher image", "GoPro photograph", 1)
            if m["decision"] in {
                "added",
                "approved for addition",
                "existing permitted club file",
            }:
                m["caption"] = m["subject"]
                m["licenceVersion"] = (
                    m["licence"].split()[-1] if m["licence"].startswith("CC ") else None
                )
            if m["decision"] == "existing permitted club file":
                asset = club[m["file"]]
                for field in ["width", "height", "alt", "credit"]:
                    m[field] = asset[field]
                m.update(
                    licence="Atlas-specific club permission",
                    licenceUrl="club/RIGHTS.txt",
                    changes="Original club rendition, unchanged.",
                    url=asset["sourcePageUrl"],
                    sourceImageUrl=asset["sourceUrl"],
                )
            if m["decision"] not in {"added", "approved for addition"}:
                continue
            if not (ROOT / "public" / m["file"]).is_file():
                raise FileNotFoundError(m["file"])
            key = Path(m["file"]).stem
            m["decision"] = "added"
            m["placements"] = [
                dict(
                    route="#/atlas/" + (dest if "/" in dest else "wiki/" + dest),
                    reason=REASONS[key],
                )
                for dest in PLACEMENTS[key]
            ]


if __name__ == "__main__":
    f = ROOT / "docs/evidence/media-inventory.json"
    rows = json.loads(f.read_text())
    publish(rows)
    f.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n")
