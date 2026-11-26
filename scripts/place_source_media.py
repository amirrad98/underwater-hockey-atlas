"""Editorial placements for programmes whose subjects match a learning route."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ATLAS = "#/atlas/"


def apply_placements(rows):
    by_url = {}
    for row in rows:
        for m in row["media"]:
            if m["type"] == "video":
                by_url.setdefault(m.get("embedUrl", m["url"]), []).append(
                    (row["id"], m)
                )
    for occurrences in by_url.values():
        origins = {id for id, _ in occurrences}
        video = occurrences[0][1]
        title = video["title"].lower()
        placements = {}

        def place(reason, *routes):
            for route in routes:
                href = route if route.startswith("#") else ATLAS + route
                if href not in {ATLAS + "wiki/source/" + o for o in origins}:
                    placements.setdefault(href, reason)

        def lesson(reason, *ids):
            place(reason, *("wiki/" + id for id in ids))

        if (
            "wuha-l1-course" in origins
            or "chicago" in origins
            or "tuha-training" in origins
        ):
            reason = "The referee lesson addresses this rule, restart or signal in the level-one course."
            lesson(
                reason, "rules", "referee-pathway", "fouls-signals-and-interpretations"
            )
            place(
                reason,
                "wiki/category/rules-refereeing",
                "wiki/source/wuha-signals-course",
                "wiki/source/wuha-l1-quickref",
            )
            if "corner rule" in title:
                place(
                    "The determination explains when this specific corner offence occurs.",
                    "wiki/source/cmas-corner",
                )
            if re.search("starting play|false start", title):
                lesson("The strike starts on the referee’s signal.", "read-the-strike")
                place(
                    "The first-outlet exercise starts with a legal strike.",
                    "drills/drill-start-first-outlet",
                )
            if title == "the kit":
                lesson(
                    "The clip identifies the officials’ equipment.",
                    "equipment-and-pool-compliance",
                )
        if (
            "chicago-drills" in origins
            or "dorsal" in origins
            or re.search(
                "push-pull|practicing those flicks|school.*skills|phase 1 skills", title
            )
        ):
            reason = "The exercise demonstrates stick movement while keeping or redirecting the puck."
            lesson(reason, "puck-control")
            place(
                reason,
                "glossary/puck-control",
                "drills/drill-control-two-exits",
                "wiki/category/skills-coaching/individual-technique",
            )
            if re.search("curl|deep v|push-pull|figure (eight|six)", title):
                place(
                    "A change of direction creates the second exit in this sequence.",
                    "board/tactic-turn-and-return",
                    "glossary/first-touch",
                )
            if "star drill" in title:
                place(
                    "The source describes the same star-shaped puck path.",
                    "wiki/source/atlantis-star",
                )
        if "atlantis-flick" in origins or re.search(
            r"\bflicks?\b|kelp dive and passing", title
        ):
            reason = "Players use the pass or flick to release the puck to a teammate."
            lesson(reason, "passing", "puck-control")
            place(
                reason,
                "glossary/passing-lane",
                "drills/drill-pass-receive-release",
                "drills/drill-receive-scan-choose",
                "wiki/category/skills-coaching/individual-technique",
            )
            if "wall" in title:
                place(
                    "This wall attack ends with a forward pass into a usable outlet.",
                    "board/tactic-wall-release",
                    "drills/drill-wall-open-outlet",
                    "glossary/support",
                )
                lesson("The receiver supports the wall carrier.", "team-support")
            if "advantage" in title:
                place(
                    "The advantage restart provides a live example of releasing the puck.",
                    "wiki/source/ffessm-advantage",
                )
        if "atlantis-strike" in origins:
            reason = "The example shows reaching the puck at the start or finding the first outlet."
            lesson(reason, "read-the-strike", "transition")
            place(
                reason,
                "drills/drill-start-first-outlet",
                "drills/drill-turnover-first-jobs",
                "board/tactic-regain-outlet",
                "glossary/first-touch",
            )
            if "side pass" in title:
                lesson(
                    "The next touch is a lateral outlet pass.",
                    "passing",
                    "team-support",
                )
        if "cmas-clean-sport" in origins:
            place("CMAS uses this film to explain its anti-doping programme to athletes.",
                  "wiki/safeguarding-and-clean-sport", "wiki/category/safety-health",
                  "wiki/source/cmas-clean-education", "wiki/source/cmas-antidoping-2026")
        if "hydro-analysis" in origins:
            reason = "The coach uses submitted footage to review an actual player’s decisions."
            lesson(reason, "video-review", "coaching-pathways")
            place(
                reason,
                "drills/drill-review-pause-predict",
                "glossary/visible-evidence",
                "wiki/category/skills-coaching/team-play-and-analysis",
            )
        if origins & {
            "atlantis",
            "nova-club",
            "quebec-instructors",
            "boa-clubs",
            "uwhportal",
        }:
            reason = "This introduction gives a new reader a view of the sport and its equipment."
            lesson(reason, "start-here", "first-session")
            place(reason, "wiki/category/learn/game-introductions")
        if "stirling-diy" in origins and "glovemaking" in title:
            reason = (
                "The base layer is part of constructing a protective playing glove."
            )
            lesson(reason, "equipment", "equipment-care", "diy-boundaries")
            place(reason, "glossary/equipment-system", "wiki/category/equipment")
        if "dorsal-contact" in origins:
            lesson("The 1967 film depicts an earlier period of the game.", "history")
        if origins & {
            "ckpg-2023",
            "ckpg-2026",
            "club-home",
            "club-gear",
            "instagram-profile",
            "nationals-2026-report",
        }:
            place(
                "The club profile describes the TimberWhales team, local practices and nationals appearances.",
                "#/about",
            )
            if origins & {"club-home", "club-gear"}:
                place(
                    "These clips accompany the same club and team gallery.", "#/gallery"
                )
        if "city-aquatics" in origins:
            place(
                "The accessibility tour shows the facility used by the TimberWhales.",
                "#/join",
            )
        if re.search(r"3\s?(?:v|x)\s?3|three-on-three|\b2v2\b|\b6v2\b", title):
            reason = "The labelled team sizes give a match example of the small-sided format."
            lesson(reason, "small-sided-games")
            place(reason, "glossary/practice-constraint")
        if (
            re.search("school.*lesson|school session|warm.?up|hockey school", title)
            and "stirling-diy" in origins
        ):
            lesson(
                "The club playlist identifies this session as part of its hockey school or warm-up.",
                "learning-path",
                "coaching-pathways",
            )
        if "stirling-diy" in origins and re.search("singapore|suhc|sea games", title):
            place(
                "The programme documents the Singapore club or its regional competition.",
                "wiki/source/singapore",
            )
        if origins & {
            "ffessm-video",
            "uwhnews",
            "cmas-tv",
            "cmas-footage-2026",
            "czech-library",
            "canam",
        } or (
            "stirling-diy" in origins
            and re.search(
                "championship|match|cup|nationals|scrimmage|game|highlights|invitational|mini-olympics|mi 2019",
                title,
            )
        ):
            reason = "The competition collection covers match broadcasts, court feeds and broadcaster programmes."
            place(reason, "wiki/category/competition/match-broadcasts")
        if "ffessm-video" in origins:
            place(
                "The opening Division 1 round supplies multi-court footage for comparing camera angles.",
                "wiki/video-review",
                "drills/drill-review-pause-predict",
            )
        if origins & {"cmas-footage-2026", "cmas-tv"}:
            place(
                "This is a replay of the 2026 Asian championship covered by this source.",
                "wiki/source/asia-2026",
            )
        if (
            "nationals-2026-report" in origins
            and "canadian nationals 2026" in title
            or "ckpg-2026" in origins
        ):
            place(
                "This is the TimberWhales account of, or preparation for, the Vancouver nationals in May 2026.",
                "wiki/source/canada-nationals-2026",
            )
        if "tasmania" in origins:
            if "promo" in title:
                lesson(
                    "The Tasmanian association uses the film to introduce the sport.",
                    "start-here",
                )
                place(
                    "A national affiliate’s introduction to the sport.",
                    "wiki/category/learn/game-introductions",
                )
            else:
                lesson(
                    "The federation’s timing-system recording illustrates audible game signals.",
                    "referee-pathway",
                )
        if "stirling-diy" in origins and re.search(
            "trying underwater hockey|球新球变|jakarta underwater hockey club", title
        ):
            lesson(
                "The club playlist presents the sport or a local team to newcomers.",
                "start-here",
            )
        if "chicago-drills" in origins:
            place(
                "The drills collection develops the same individual puck handling mechanics.",
                "wiki/category/skills-coaching?collection=playbook-drills",
            )
        if (
            "atlantis-strike" in origins
            or "wall" in title
            and "atlantis-flick" in origins
        ):
            place(
                "The sequences collection covers the opening outlet and routes away from the wall.",
                "wiki/category/skills-coaching?collection=playbook-sequences",
            )
        if "instagram-profile" in origins and re.search(
            r"practice|nationals|warm-up", title
        ):
            place(
                "The club activities collection describes training sessions and competition appearances.",
                "wiki/category/clubs?collection=club-activities",
            )
        if "wuha-l1-course" in origins:
            place(
                "The rules collection covers the level-one referee signals and restarts.",
                "wiki/category/rules-refereeing?collection=rules-wiki_sections",
            )
        if not placements:
            video["placementNote"] = (
                "Retained on its source page; the reviewed teaching routes do not cover this specific subject."
            )
        for _, item in occurrences:
            item["placements"] = [
                dict(route=k, reason=v) for k, v in placements.items()
            ]


if __name__ == "__main__":
    path = ROOT / "docs/evidence/media-inventory.json"
    rows = json.loads(path.read_text())
    apply_placements(rows)
    path.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n")
