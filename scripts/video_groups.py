"""Group the atlas's large video collections by the competitions and series they cover."""

import re

def group_title(title, source):
    t = title.casefold()
    season = re.search(r"\bsaison\s+(\d+)", t)
    years = re.search(r"\b(20\d\d)\s*[-/ ]\s*(20\d\d)\b", t)
    suffix = " · " + "–".join(years.groups()) if years else ""
    if source in {"chicago", "wuha-l1-course"}:
        if t in {"equal puck", "advantage puck", "starting play", "puck out of bounds", "breaking (false start)"}:
            return "Starts and restarts"
        if t in {"penalty goal", "penalty shot", "the sin bin", "the scoring process"}:
            return "Scoring and penalties"
        if t in {"the rule book", "the kit", "the referee's"}:
            return "Equipment and officiating"
        return "Infringements"
    if "un point c'est tout" in t:
        return "Un point c’est tout"
    if "jsns" in t:
        return "Jakarta Spat and Splash"
    if "camo montreal" in t:
        return "Montréal CAMO 6v6"
    if "bud pig cup" in t or (source=="czech-library" and "jihočeská" in t):
        return "South Bohemian hockey"
    if "china" in t and "cup" in t:
        return "China Cup"
    if "ireland" in t and "tournament" in t:
        return "Ireland’s women’s tournament"
    if "on avoine" in t:
        return "On Avoine"
    if "flickback" in t:
        return "FLICKBACK finals"
    if "ligue des opens" in t or "french open league" in t:
        if "first edition" in t:
            return "French Open League · First edition"
        return "French Open League · " + ("Season " + season[1] if season else "season not stated")
    if "unss" in t:
        return "French school championships"
    if "régional" in t or "regional" in t:
        return "Regional championships" + suffix
    if "championnat" in t or source=="ffessm-video" or re.match(r"d1[mf] - manche",t):
        year = re.search(r"20\d{2}", t)
        return "French championships" + (suffix or " · " + (year[0] if year else "season not stated"))
    if "british open" in t:
        return "British Open League"
    if "uwh league" in t:
        return "UWH League"
    if "scrimmage" in t:
        return "Singapore club scrimmages"
    if "training match" in t:
        return "Singapore women’s training matches"
    if "mini-league" in t or "suhc vs smu" in t:
        return "Singapore club competitions"
    if "oz nationals" in t:
        return "Australian nationals"
    if "sea games" in t or "seagames" in t or "mini-olympics" in t:
        return "Southeast Asian Games"
    if "asian" in t or source in {"cmas-tv", "cmas-footage-2026", "cmas-hockey"}:
        return "Asian championships"
    if "manila" in t or "mi 2019" in t:
        return "Manila Invitational"
    if any(word in t for word in ("hockey school","hockey schools","graduation","warm up","warm-up","tryout","flicks")):
        return "Hockey school and club practice"
    if "mulhouse" in t or "moulhouse" in t:
        return "Mulhouse international tournament"
    if "velay" in t:
        return "Tournoi du Velay"
    if "atlantique" in t:
        return "Coupe de l’Atlantique"
    return "Other tournament and club programmes"
