"""Reconcile editorial access and missing entries against the canonical inventory."""

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def build():
    inventory = json.loads((ROOT / "research/resource-inventory.json").read_text())
    rows = inventory["records"]
    covered = set()
    counts = dict.fromkeys(("read", "partial", "restricted", "unavailable"), 0)
    gaps = []
    for path in sorted((ROOT / "content/entries").glob("*.json")):
        entry = json.loads(path.read_text())
        covered.update(entry["inventoryIds"])
        access = entry["access"]
        counts[access["status"]] += 1
        if access["status"] != "read":
            explanation = next(s for s in entry["sections"] if s["heading"] == "What we could not verify")
            gaps.append({
                "entry": entry["id"],
                "title": entry["title"],
                "url": entry["attribution"]["url"],
                "status": access["status"],
                "checkedOn": access["checkedOn"],
                "reason": " ".join(explanation["paragraphs"]),
                **({"fullTextUnavailable": True, "extentReason": entry["fullTextUnavailableReason"]}
                   if entry.get("fullTextUnavailable") else {}),
            })
    missing = sorted({r["canonicalKey"] for r in rows if r["inventoryId"] not in covered})
    return {"canonicalSources": inventory["counts"]["canonicalKeys"], "accessCounts": counts,
            "representedRecords": len(covered), "missingCanonicalKeys": missing, "gaps": gaps}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    output = ROOT / "research/embedded-gaps.json"
    result = json.dumps(build(), ensure_ascii=False, indent=2) + "\n"
    if args.check:
        if not output.exists() or output.read_text() != result:
            raise SystemExit("Stale editorial gap register. Run python3 scripts/build_embedded_gaps.py")
    else:
        output.write_text(result)
