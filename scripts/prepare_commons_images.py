"""Acquire reviewed Wikimedia Commons images on scratch storage and install the optimized WebPs."""

import argparse
import io
import json
import shutil
from pathlib import Path

import requests
from PIL import Image, ImageOps

from build_media_inventory import COMMONS, ROOT

HEADERS = {
    "User-Agent": "UnderwaterHockeyAtlas/1.0 (educational club site; https://github.com/AmirEtminanrad/underwater-hockey-atlas)"
}


def prepare(scratch):
    metadata = scratch / "commons.json"
    if not metadata.exists():
        response = requests.get(
            "https://commons.wikimedia.org/w/api.php",
            params={
                "action": "query",
                "prop": "imageinfo",
                "format": "json",
                "titles": "|".join("File:" + n for n in COMMONS),
                "iiprop": "extmetadata|url|size",
                "iiurlwidth": 960,
            },
            headers=HEADERS,
            timeout=30,
        )
        response.raise_for_status()
        metadata.write_text(json.dumps(response.json()))
    for item in json.loads(metadata.read_text())["query"]["pages"].values():
        name = item["title"].removeprefix("File:")
        entry, slug, _, _ = COMMONS[name]
        info = item["imageinfo"][0]
        licence = info["extmetadata"]["LicenseShortName"]["value"]
        if licence not in {"Public domain", "CC BY-SA 3.0", "CC BY-SA 4.0"}:
            raise ValueError(f"Recheck the changed licence for {name}")
        cached = scratch / (name + ".webp")
        if not cached.exists():
            for url in [info["thumburl"], info["url"]]:
                response = requests.get(url, headers=HEADERS, timeout=30)
                if response.ok:
                    break
            response.raise_for_status()
            with Image.open(io.BytesIO(response.content)) as original:
                im = ImageOps.exif_transpose(original).convert("RGB")
                im.thumbnail((1152, 1000))
                for quality in [82, 76, 68, 58]:
                    im.save(cached, quality=quality)
                    if cached.stat().st_size <= 250000:
                        break
        if cached.stat().st_size > 250000:
            raise ValueError(name + " exceeds per-file budget")
        dest = ROOT / "public/media" / entry / (slug + ".webp")
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(cached, dest)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("scratch", type=Path)
    prepare(parser.parse_args().scratch)
