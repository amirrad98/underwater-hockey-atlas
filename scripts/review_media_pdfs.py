import fitz, json, io, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
import argparse

parser = argparse.ArgumentParser(
    description="Make RAM-only contact sheets and an object index for visual PDF review."
)
parser.add_argument("observations", type=Path)
r = parser.parse_args().observations
docs = {}
for folder in ["review", "extra", "more", "recovered", "archobs"]:
    for p in (r / folder).glob("*.pdf"):
        if p.read_bytes()[:4] == b"%PDF":
            docs[p.stem] = p
sheets = []
index = {}
digests = {}
for id, f in sorted(docs.items()):
    doc = fitz.open(f)
    index[id] = {}
    for n, page in enumerate(doc, 1):
        for im in page.get_images():
            x = im[0]
            if str(x) in index[id]:
                continue
            try:
                obj = doc.extract_image(x)
                b = obj["image"]
                key = hashlib.sha256(b).hexdigest()
                k = digests.get(key)
                if k is None:
                    a = Image.open(io.BytesIO(b))
                    a.thumbnail((87, 62))
                    k = len(digests)
                    digests[key] = k
                    if k % 120 == 0:
                        sheets.append(Image.new("RGB", (900, 12 * 82), "#eeeeee"))
                    px = (k % 10) * 90
                    py = (k % 120 // 10) * 82
                    sheets[-1].paste(a.convert("RGB"), (px, py))
                    ImageDraw.Draw(sheets[-1]).text((px, py + 62), str(k), fill="black")
                index[id][str(x)] = {"key": k, "page": n, "digest": key}
            except Exception as e:
                print(id, str(e)[:80])
for k, s in enumerate(sheets):
    s.save(r / ("pdf-sheet-" + str(k) + ".jpg"))
(r / "pdf-index.json").write_text(json.dumps(index))
