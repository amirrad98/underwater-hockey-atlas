"""Publish the human-readable rights register and reconcile summary figures."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
rows = json.loads((ROOT / "docs/evidence/media-inventory.json").read_text())
media = [m for e in rows for m in e["media"]]
added = [m for m in media if m["decision"] == "added"]
club = [m for m in media if m["decision"] == "existing permitted club file"]
refused = sum(m["decision"].startswith("not reusable") for m in media)
players = sum(m["decision"] == "embed" for m in media)
cards = sum(m["decision"] == "watch card" for m in media)
size = sum((ROOT / "public" / m["file"]).stat().st_size for m in added)
licences = ", ".join(sorted({m["licence"] for m in added}))
summary = (
    f"The source-media inventory covers {len(rows)} entries. On their source pages, {players} lazily loaded YouTube and Vimeo player frames and {cards} publisher watch cards accompany the reading. "
    f"The atlas adds {len(added)} Commons images ({size:,} bytes in total) under {licences}. It also displays {len(club)} already-permitted club stills on their source entries. "
    f"The ledger records {refused:,} image occurrences retained solely at their publishers because reuse rights could not be established. Counts are by source occurrence unless explicitly described as files."
)
direct = sum(any(a["result"] in {"HTML","PDF"} and a["url"].rstrip("/") == row["source"].rstrip("/")
                 for a in row["attempts"]) for row in rows if row["inspection"] != "access gap")
missing = [row["id"] for row in rows if row["inspection"] == "access gap"]
access = (f"Chromium reviewed {direct} entries at the catalogued URL and {len(rows)-len(missing)-direct} through redirects, "
          f"archived publications or publisher equivalents. Two original bodies remain unavailable: {', '.join(missing)}. "
          "Round two recovered 27 archived originals and one NCBI equivalent.")
rights = [
    "# Source media rights",
    "",
    summary,
    "",
    access,
    "",
    "## Added image files",
    "",
    "| Local WebP | Original and credit | Licence | Changes |",
    "|---|---|---|---|",
]
for m in added:
    rights.append(
        f"| [{m['file'][6:]}]({m['file'][6:]}) | [{m['title']}]({m['url']}) · {m['credit']} | [{m['licence']}]({m['licenceUrl']}) | {m['changes']} |"
    )
rights += [
    "",
    "CC BY-SA adaptations are distributed under the same licence version as the original. The public-domain photograph is credited to its U.S. Coast Guard photographer. These are supplemental Commons illustrations. The source entry identifies the topic illustrated.",
    "",
    "Club stills remain in their original asset directory and retain the owner’s project-specific permission. The source entry uses the existing file, credit and description. [Club permission](../club/RIGHTS.txt)",
    "",
    "The Cureus submersion paper declares CC BY 4.0. Its results are printed as tables, and its repeated raster is the journal graphic. The Springer injury study declares CC BY 4.0 for included content. The image cards found in its related-publications section belong to other publications. Neither paper supplied a new article figure for this gallery.",
    "",
]
(ROOT / "public/media/RIGHTS.md").write_text("\n".join(rights))
for fname, prefix in [("README.md", ""), ("docs/PROVENANCE.md", "../")]:
    p = ROOT / fname
    s = p.read_text().split("\n<!-- source-media-rights -->")[0].rstrip()
    addition = f"\n\n<!-- source-media-rights -->\n## Source photographs and films\n\n{summary}\n\n{access} [Image rights register]({prefix}public/media/RIGHTS.md) · [Source-by-source ledger]({prefix}docs/evidence/media-inventory.json)\n"
    p.write_text(s + addition)
