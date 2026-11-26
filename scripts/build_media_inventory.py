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
REFUSAL = "not reusable: all rights reserved / no licence found"
SOURCE = "#/atlas/wiki/source/"


def read(path):
    return json.loads(path.read_text())


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")


def clean_url(url):
    if url.startswith("file:"):
        return "archived publisher document"
    if re.search(
        r"google.*(?:ad|doubleclick)|bentfish|postland\.site|park.*domain|sedoparking",
        url,
        re.I,
    ):
        return url.split("?")[0]
    return url.split("#")[0]


def content_kind(o):
    if o.get("format") == "pdf":
        return "PDF"
    title = o.get("title", "")
    text = o.get("text", "").strip()
    if (
        o.get("status", 999) < 400
        and len(text) > 80
        and not re.search(
            r"just a moment|bot verification|^login|sign in - google|access denied|verify you are human",
            title,
            re.I,
        )
        and not (
            len(text) < 500
            and re.search(
                r"enable javascript|human verification|request access", text, re.I
            )
        )
    ):
        return "HTML"
    return "unavailable"


def picture(url, title, publisher):
    return dict(
        type="image",
        url=url,
        provider=publisher,
        title=title,
        subject=title,
        licence="No asset-specific reuse permission identified",
        decision=REFUSAL,
    )


def decorative(i, entry):
    name = unquote(urlsplit(i["url"]).path).lower()
    alt = i["alt"].lower()
    if entry in {
        "city-map",
        "ubc-geocode",
        "stalbans-geocode",
        "wada-list",
        "uwh-injury-study-2024",
        "science-hemoptysis",
        "uwhref-l3-assessment",
    }:
        # Map tiles, neighbouring landmarks, institutional chrome and related-publication teasers.
        return True
    if entry.startswith("treatise-fouls-"):
        return not re.search(
            r"treatise|gu[ií]a de faltas|guide (?:des|sur les) fautes", alt, re.I
        )
    if entry == "excluded-4" and not re.search(
        "hockey|pulpo|octopush|disco|guante", alt + " " + name
    ):
        return True
    if re.search(
        r"btn_|nophoto|no[-_ ]image|spinner|qr[- ]code|instagram icon|go to |scroll to top|arrow[-_]|\.svg$|app.store|google.play|video poster|flagcdn|f00[0-9]\.jpg|captcha|userway|powered by|flag of|promo image",
        name + " " + alt,
        re.I,
    ):
        return True
    if name.endswith(".svg") and not re.search("drill|diagram|signal|formation", name):
        return True
    if i["width"] and i["width"] <= 12:
        return True
    return bool(
        re.search(
            r"logo|sprite|favicon|avatar|icon[_./-]|loader|/vt$|/vt/|/maps/|/tiles/|spotlight-poi|marker|locat.*-map|/emoji|payment|paypal|facebook|instagram\.svg|twitter|youtube\.svg|pinterest|bluesky|syndication|/pixel|clear1x1|transparent\.|googletag|ytimg\.com|yt3\.|profile picture|sponsor|powered by|preload|euro options|howarth timber|sheffield international venues|nottingham building society|seal_volusion|springernature|loading|waiting\.\.\.",
            name + " " + alt,
            re.I,
        )
        or re.search(
            r"i\.ytimg\.com|maps\.google|gstatic\.com|gravatar\.com|servedbyadbutler|doubleclick\.net",
            i["url"],
        )
        or alt
        in {
            "facebook",
            "instagram",
            "twitter",
            "home",
            "menu image",
            "bentfish",
            "shopping cart",
            "preload image",
        }
    )


def publisher_context(id, url, context):
    """Use adjacent publisher labels and reviewed filename/section evidence."""
    path = unquote(urlsplit(url).path).lower()
    basename = path.split("/")[-1]
    alt = context.get("alt", "")
    label = context.get("label", "").split("\n")[0]
    heading = context.get("heading", "")
    # These common page elements were also present on non-hockey landing pages.
    if re.search(
        r"brand-|default-background|background-|cabecerafvas|bannerpescadores|calendario2026|postland|map-pin|button\d|shopping.cart|google-safe|site-blindado|fabricado-no-brasil|footer-toast|business-pug|ink_[0-9]|gift-wrapped|wavy-water|sale-sign|scuola_dipesc|comunicato_congepi|roadclosurewebbadge|preloader|fin[s]?wimming|asturiano|murena|anuncia-|admin-login|hqdefault|cover_issue_|unsplash-image|badge-google|badge-app|yt3\.|siteheader",
        path,
        re.I,
    ):
        return None
    if id in {"fvas-course", "sportalsub"} and not re.search(
        r"hockey|uw[hf]|subacuaticos-colectivos|entrenador-colectivos", basename, re.I
    ):
        return None
    if id in {
        "uwhnews",
        "nz-policies",
        "nz-ref-resources",
        "usoa-home",
        "ubc-facility",
        "brazil-cbpds",
        "excluded-6",
        "uwhref-l3-assessment",
    }:
        return None
    if id in {"cmas-tv", "cmas-footage-2026"} and (
        "eyJ" in url or basename.endswith(".svg")
    ):
        return None  # Programme artwork is represented by the replay itself.
    if id in {"uwhnz-clubs", "uwhnz-schools"} and re.search(
        r"98ee640d|c5988498|6b7fb2d1|e19528de|31612243|131bf926|369c302c", basename
    ):
        return None
    if (
        id == "uha-videos"
        and label == "Visit website"
        or basename
        in {
            "rtf.png",
            "mpg.png",
            "sport-nz.jpg",
            "nzuw-assoc.jpg",
            "uwh-portal.webp",
            "auf.gif",
            "australia.jpg",
            "uwhbanner.png",
        }
    ):
        return None
    if re.search(
        r"footer|sponsor|nav[-_ ]?icon|brand[-_ ]?logo|social[-_ ]?(link|button|icon)",
        context.get("class", ""),
        re.I,
    ):
        return None
    for text in [label, heading]:
        if (
            text
            and text.lower()
            not in {
                "more info",
                "visit website",
                "picture",
                "home",
                "search",
                "buscar",
                "powered by",
            }
            and not text.startswith("http")
        ):
            return "Illustration accompanying “" + text[:150] + "”"
    groups = {
        "dorsal-sticks": "Product image in Dorsal’s stick range",
        "tuha-training": "Illustration accompanying the Tasmanian training notes",
        "ffessm-ie": "Illustration in the initiator-coach course materials",
        "act-club": "Photograph in ACT’s underwater hockey introduction",
        "club-gear": "Illustration in the TimberWhales equipment section",
        "chicago": "Image in the Chicago club introduction",
        "asap-about": "Image in the equipment maker’s account of its hockey products",
        "tuha-equipment": "Equipment shown by the Tasmanian association",
        "club-home": "Image in the TimberWhales home or gallery page",
        "uwhportal": "Event listing artwork",
        "uha-states": "Illustration on the Australian association’s club listing",
        "stirling-diy": "Illustration in the club FAQ",
    }
    return groups.get(
        id, "Publisher supplies no individual caption or subject identification"
    )


def video(provider, url, title, summary, decision="watch card", **extra):
    return dict(
        type="video",
        provider="YouTube" if provider.lower() == "youtube" else provider,
        url=url,
        title=title,
        subject=summary,
        licence="External playback on publisher’s service",
        decision=decision,
        **extra
    )


def channel_videos(r):
    for v in read(r / "channel.json"):
        vid = v["url"].split("v=")[-1].split("&")[0]
        p = read(r / "player" / (v["url"].split("v=")[-1] + ".json"))
        title = p["title"] or v["label"]
        desc = p["description"]
        if re.search(
            r"apnée|nage avec palmes|finswimming|rugby subaquatique|tir sur cible|de PSP",
            title,
            re.I,
        ):
            continue
        chapters = [
            s.strip()
            for s in desc.splitlines()
            if re.match(r"^\d{1,2}:\d{2}", s.strip())
        ]
        if chapters:
            summary = (
                "The broadcast lists these chapter markers: "
                + " · ".join(chapters[:3])
                + "."
            )
        else:
            summary = "The programme is identified by its broadcast title only."
        yield video(
            "YouTube",
            "https://www.youtube.com/watch?v=" + vid,
            title,
            summary,
            "embed",
            embedUrl="https://www.youtube-nocookie.com/embed/" + vid,
        )


def build(r):
    club = read(ROOT / "public/club/manifest.json")
    approved = {
        v["sourceUrl"].split("/v1/")[0]: v
        for group in ["photos", "portraits", "logos"]
        for v in club[group]
    }
    pdf = read(r / "pdf-index.json")
    reels = read(r / "reel-notes.json")
    reel_text = dict(
        zip(
            ["DfQ9bdRB9Yd", "DfPvhr0MO-k", "DdsCyDfP08f", "DdqL_sENtdr", "DYgBTDwp0S-"],
            [
                (
                    "Three-on-three practice",
                    "The club describes footage from its last three-on-three practice.",
                ),
                (
                    "Timberhorses warm-up",
                    "The team calls its warm-up the Timberhorses and tags the reel as a warm-up.",
                ),
                (
                    "Watching the TimberWhales",
                    "The club presents a spectator’s view of the TimberWhales and tags GoPro.",
                ),
                (
                    "Back at practice",
                    "The club announces the return of practices and invites new members to try a session.",
                ),
                (
                    "Canadian nationals 2026",
                    "The team describes its second nationals appearance and reports scoring in every game.",
                ),
            ],
        )
    )
    pdf_labels = read(ROOT / "scripts/media_pdf_labels.json")
    image_review = read(ROOT / "scripts/media_image_review.json")
    contexts = read(r / "context.json")
    rows = []
    for f in sorted((ROOT / "content/entries").glob("*.json")):
        e = read(f)
        id = e["id"]
        source = e["attribution"]["url"]
        publisher = e["attribution"]["publisher"]
        attempts = []
        docs = {}
        assets = {}
        excluded = 0

        def add(m):
            assets.setdefault((m["type"], m["url"]), m)

        for folder in [
            "obs",
            "review",
            "extra",
            "more",
            "recovered",
            "archobs",
            "last",
        ]:
            p = r / folder / f.name
            if not p.exists():
                continue
            for o in read(p):
                kind = content_kind(o)
                observed = clean_url(o.get("finalUrl", o["url"]))
                attempts.append(
                    dict(
                        url=observed,
                        checkedAt=o["checkedAt"],
                        http=o.get("status"),
                        result=kind,
                        evidence=(
                            o.get("title")
                            or (o.get("error", "").splitlines() or [""])[0]
                            or kind
                        )[:170],
                    )
                )
                if kind == "PDF":
                    pdf_path = p.with_suffix(".pdf")
                    attempts[-1]["sha256"] = hashlib.sha256(
                        pdf_path.read_bytes()
                    ).hexdigest()
                if id == "ffessm-vol0" and kind != "unavailable":
                    attempts[-1]["edition"] = (
                        "October 2026 successor"
                        if kind == "PDF"
                        else "Other federation page"
                    )
                    if kind != "PDF":
                        continue
                if kind != "unavailable":
                    docs[observed] = (kind, o, folder)
        for v in e.get("embeds", []):
            add(
                video(
                    v["provider"].title(),
                    v["watchUrl"],
                    v["title"],
                    v["summary"],
                    "embed",
                    embedUrl=v["embedUrl"],
                )
            )
        if id == "uwhnews":
            for v in channel_videos(r):
                add(v)
        if id in {"chicago", "stirling-diy"}:
            existing = {v["url"]: v for v in assets.values() if v["type"] == "video"}
            for item in read(r / (id + "-playlist.json")):
                title = item["title"]
                if "Nina Dobrev" in title or item["url"] in existing:
                    continue
                vid = item["url"].split("v=")[1]
                prior = next(
                    (
                        v
                        for entry in rows
                        for v in entry["media"]
                        if v["type"] == "video" and v["url"] == item["url"]
                    ),
                    None,
                )
                summary = (
                    prior["subject"]
                    if prior
                    else "Listed by the club in its "
                    + ("referee training" if id == "chicago" else "underwater hockey")
                    + " playlist. Only the programme title is confirmed."
                )
                add(
                    video(
                        "YouTube",
                        item["url"],
                        title,
                        summary,
                        "embed",
                        embedUrl="https://www.youtube-nocookie.com/embed/" + vid,
                    )
                )
        for kind, o, folder in docs.values():
            if kind == "PDF":
                continue
            for i in o["images"]:
                url = i["url"]
                if (
                    decorative(i, id)
                    or not url.startswith("https://")
                    and not url.startswith("http://")
                ):
                    excluded += 1
                    continue
                context = next(
                    (
                        c
                        for c in contexts.get(id, [])
                        if c["url"].split("?")[0] == url.split("?")[0]
                    ),
                    {},
                )
                identity = url.split("?")[0]
                context_title = publisher_context(id, url, context)
                if identity in image_review:
                    context_title = image_review[identity]
                if re.search(
                    r"footeryt|gift.certificate|gift voucher",
                    url + " " + i["alt"],
                    re.I,
                ):
                    context_title = None
                if url.split("?")[0].rstrip("/") == o["url"].split("?")[0].rstrip("/"):
                    context_title = None
                if context_title is None:
                    excluded += 1
                    continue
                a = approved.get(url.split("/v1/")[0])
                if a:
                    if a["src"].startswith("club/club-logo"):
                        excluded += 1
                        continue
                    add(
                        dict(
                            type="image",
                            provider=publisher,
                            url=a["sourceUrl"],
                            title=a["id"],
                            subject=a["caption"],
                            alt=a["alt"],
                            licence="TimberWhales project permission • public/club/RIGHTS.txt",
                            credit=a["credit"],
                            file=a["src"],
                            decision="existing permitted club file",
                        )
                    )
                    continue
                title = i.get("caption") or i["alt"]
                if not title or title.lower() in {"picture", "image"}:
                    title = context_title
                elif re.search(r"\.(?:gif|jpe?g|webp|png|svg)(?:$|\?)", title, re.I):
                    title = "Publisher image (" + title + ")"
                if not re.search(
                    r"cdninstagram|fbcdn|[?&](?:id|image|file|src)=", url, re.I
                ):
                    url = url.split("?")[0]
                if "cdninstagram" in url or "fbcdn.net" in url:
                    url = url.split("?")[0]
                identity = re.sub(
                    r"_(?:[0-9]+x[0-9]*|x[0-9]+)(?=\.)|-[0-9]+x[0-9]+(?=\.)",
                    "",
                    url.split("?")[0],
                )
                assets.setdefault(("image", identity), picture(url, title, publisher))
            for l in o["links"]:
                u = l["url"]
                match = re.search(r"instagram\.com/(?:[^/]+/)?reel/([\w-]+)", u)
                if match and match[1] in reels:
                    title, summary = reel_text[match[1]]
                    add(
                        video(
                            "Instagram",
                            "https://www.instagram.com/reel/" + match[1] + "/",
                            title,
                            summary,
                        )
                    )
                if "tv.cmas.org/sportitem/" in u and l["label"]:
                    add(
                        video(
                            "CMAS TV",
                            u,
                            l["label"],
                            "CMAS lists this court replay in its 2026 Asian Championship schedule. Playback may require an account.",
                        )
                    )
                if id == "tasmania" and ".mp4" in u:
                    buzzer = "buzzer" in u
                    add(
                        video(
                            "Underwater Hockey Tasmania",
                            u,
                            (
                                "Timing system buzzer sounds"
                                if buzzer
                                else "Underwater Hockey Tasmania promo"
                            ),
                            (
                                "The association introduces the buzzer sounds for each grade."
                                if buzzer
                                else "The association presents its promotional film and credits Angus Ashton."
                            ),
                        )
                    )
        if any(kind == "PDF" for kind, _, _ in docs.values()):
            kind, o, folder = next(
                (v for v in reversed(list(docs.values())) if v[0] == "PDF")
            )
            document_url = clean_url(o.get("finalUrl", o["url"])) if id == "ffessm-vol0" else source
            pages = (r / folder / (id + ".txt")).read_text().split("\f")
            figure_pages = set()
            for n, pg in enumerate(pages, 1):
                if id in {"unbc-history", "ffessm-vol1", "ffessm-vol0"} and (
                    id == "unbc-history" or n > (20 if id == "ffessm-vol1" else 37)
                ):
                    continue
                for line in pg.splitlines():
                    caption = " ".join(line.split())
                    if "..." in caption or not re.match(
                        r"^(?:figure|figura|fig\.)[ -]*\d", caption, re.I
                    ):
                        continue
                    key = caption.split(":")[0]
                    assets["figure", n, key] = picture(
                        document_url + "#page=" + str(n), caption, publisher
                    )
                    figure_pages.add(n)
            for obj, v in pdf[id].items():
                if v["page"] in figure_pages:
                    continue
                subject = pdf_labels[v["digest"]]
                if subject:
                    u = document_url + "#page=" + str(v["page"])
                    m = picture(u, subject, publisher)
                    m["object"] = int(obj)
                    assets["pdf", obj] = m
                else:
                    excluded += 1
        if id == "uwhportal":
            link = next(
                l["url"]
                for l in read(r / "obs" / f.name)[-1]["links"]
                if "uwh-hero-promo.mp4" in l["url"]
            )
            add(
                video(
                    "UWH Portal",
                    link,
                    "UWH Portal promotional film",
                    "The portal introduces underwater hockey with pool footage, including two gloved players holding up black and white sticks.",
                )
            )
        if id == "club-home":
            add(
                video(
                    "UNBC TimberWhales",
                    source,
                    "Nationals highlight",
                    "The club labels its featured homepage clip as the team playing at nationals.",
                )
            )
        if id.startswith("ckpg-"):
            add(video("CKPG Today", source, e["title"], e["summary"]))
        if id == "club-gear":
            for l in read(r / "obs" / f.name)[-1]["links"]:
                if "ca3f1f_2b7d5abaf1e647aa942fc99ce924c3e0/" in l["url"]:
                    add(
                        video(
                            "UNBC TimberWhales",
                            l["url"],
                            "Goal at the 2024 nationals",
                            "The club introduces this clip as a goal scored by a TimberWhales player at the May 2024 nationals.",
                        )
                    )
        if id == "club-home":
            gallery = read(r / "gallery-verified.json")
            urls = [u for x in gallery for u in x["videos"]]
            for item in gallery:
                key = item["img"].split("/media/")[-1].split("f00")[0]
                u = next(u for u in urls if key in u)
                add(
                    video(
                        "UNBC TimberWhales",
                        u,
                        "2023–2024 gallery, clip " + str(item["n"]),
                        {
                            2: "Swimmers move above a marked pool lane while a player reaches along the bottom.",
                            8: "A submerged camera looks along the lane markings toward swimmers in the distance.",
                            10: "The camera looks across the surface toward teammates lined up at the edge of the pool.",
                            16: "The club also identifies this underwater clip as a goal by a teammate at the May 2024 nationals.",
                            22: "The team lines up shoulder to shoulder at the edge of the pool wearing masks and snorkels.",
                            29: "A group runs from the beach into open water with mountains across the bay.",
                        }[item["n"]],
                    )
                )
        rows.append(
            dict(
                id=id,
                source=source,
                inspection=(
                    "original unavailable; successor inspected"
                    if id == "ffessm-vol0"
                    else (
                        "source or publisher document inspected"
                        if docs
                        else "access gap"
                    )
                ),
                attempts=attempts,
                excludedDecorativeOrUnrelated=excluded,
                media=list(assets.values()),
            )
        )
    supplemental_images(rows, r)
    return rows


# Supplemental illustrations from file-specific Commons records. Each is independent
# of the publisher of the entry it illustrates.
COMMONS = {
    "110319-G-EM820-484 (5579720037).jpg": (
        "atlantis-strike",
        "approach",
        "A player dives headfirst between two dark pool lines, stick out in front.",
        "A Coast Guard Academy player dives with a stick extended between the pool markings in March 2011.",
    ),
    "AnnotatedOctopushPlayer.png": (
        "italian-manual",
        "player-equipment",
        "Seven numbered callouts point to a swimmer’s mask, cap, snorkel, fin, stick, puck and glove.",
        "Equipment in use, with callouts from the headgear to the puck and playing hand.",
    ),
    "Glove-stick-puck.jpg": (
        "tuha-equipment",
        "glove-stick-puck",
        "A black gloved hand holds a short white stick beside a pink puck.",
        "The short stick, glove and weighted puck together on the pool floor.",
    ),
    "OctopushTwoPlayers28092009.JPG": (
        "chicago-drills",
        "contested-puck",
        "Two players reach down with their sticks toward one puck on the tiled floor.",
        "Players contest possession at the 2009 university nationals in Bangor.",
    ),
    "Technisub Ala Swimming Fins with Coloured Fin Grips.jpg": (
        "tuha-equipment",
        "fins-and-grips",
        "Two black fins lie side by side with yellow and red fin grips displayed on the blades.",
        "Technisub Ala fins with separate grips laid out for comparison.",
    ),
    "UWH mask.jpg": (
        "tuha-beginners",
        "mask",
        "A black diving mask has two clear lenses and an adjustable strap.",
        "A twin-lens, low-volume mask used in underwater hockey.",
    ),
    "UnderwaterHockeyEquipment.JPG": (
        "club-gear",
        "kit",
        "Fins, cap, mask, snorkel and glove arranged together.",
        "An example of personal playing kit. The white cap has a perforated ear guard.",
    ),
}


def supplemental_images(rows, r):
    from html import unescape
    from PIL import Image

    pages = read(r / "commons.json")["query"]["pages"]
    for p in pages.values():
        name = p["title"].removeprefix("File:")
        id, slug, alt, caption = COMMONS[name]
        info = p["imageinfo"][0]
        meta = info["extmetadata"]

        def field(key):
            return unescape(
                re.sub("<[^>]+>", "", meta.get(key, {}).get("value", ""))
            ).strip()

        credit = field("Attribution") or field("Artist")
        if name.startswith("110319"):
            credit = "Petty Officer 1st Class NyxoLyno Cangemi, U.S. Coast Guard"
        url = info["descriptionurl"]
        with Image.open(r / (name + ".webp")) as im:
            width, height = im.size
        row = next(e for e in rows if e["id"] == id)
        row["media"].append(
            dict(
                type="image",
                provider="Wikimedia Commons",
                url=url,
                title=name,
                subject=caption,
                origin="Supplemental Commons file",
                licence=field("LicenseShortName"),
                licenceUrl=field("LicenseUrl").replace("http:", "https:")
                or url + "#Licensing",
                credit=credit,
                changes="Resized within 1152 × 1000 pixels and encoded as WebP without cropping.",
                alt=alt,
                width=width,
                height=height,
                file="media/" + id + "/" + slug + ".webp",
                decision="approved for addition",
            )
        )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("observations", type=Path)
    args = parser.parse_args()
    from place_source_media import apply_placements

    rows = build(args.observations)
    apply_placements(rows)
    from publish_media_images import publish

    publish(rows)
    save(ROOT / "docs/evidence/media-inventory.json", rows)
