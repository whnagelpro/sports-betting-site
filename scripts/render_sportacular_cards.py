#!/usr/bin/env python3
"""Build Sportacular's daily black-card videos from the published sheets."""

import csv
import io
import subprocess
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit("Install Pillow first: pip install pillow")

PHX = ZoneInfo("America/Phoenix")
W, H = 1080, 1920
SECONDS = 10
# Instagram's crop keeps the center square of this 9:16 frame (420px off
# the top and the bottom). YouTube shows the whole frame. Keep every
# glyph inside that square, with a margin, and off both side edges.
SAFE_MARGIN_Y = 36
SAFE_MARGIN_X = 90
SAFE_TOP = (H - W) // 2 + SAFE_MARGIN_Y
SAFE_BOTTOM = H - (H - W) // 2 - SAFE_MARGIN_Y
MAX_TEXT_W = W - SAFE_MARGIN_X * 2

SHEETS = [
    ("NBA",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=1553479471&single=true&output=csv",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV5XcArDjbKFyuONKov27C10JpN63ZcNiVKMnz5G4OEbM4tGToyslSZw9anHPAQfCE0IQupDMg8Cay/pub?gid=590324617&single=true&output=csv"),
    ("NHL",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=959803781&single=true&output=csv",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTgu9bsGUhI1gicOOfLrgYHmNMfrl3W1OKhAVs9cdrdd2CagJZSVM3F25hQ8vk0aRK7hapVmbNWQP/pub?gid=1839953184&single=true&output=csv"),
    ("MLB",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=989861231&single=true&output=csv",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vRp1qdWZXtA4IB8NB6xnrtirs_Lv3EWNyyJbfpmR4_BZNujv-u4KgaOcJ6do9OfSWnIXeS56EfYQaZx/pub?gid=1502960090&single=true&output=csv"),
    ("NFL",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=1933017030&single=true&output=csv",
     "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7eg-0liRvxa9q2k6IM2mipst48DHUMa8yXltD8irldOtim2Emic7w0rtl1gfT5xl_AVhR29jBrqY1/pub?gid=2077637558&single=true&output=csv"),
]

BOOKS = {
    "fanduel": "FanDuel", "draftkings": "DraftKings", "betmgm": "BetMGM",
    "betrivers": "BetRivers", "caesars": "Caesars", "kalshi": "Kalshi",
    "polymarket": "Polymarket", "fanatics": "Fanatics", "betparx": "BetParx",
    "ballybet": "Bally Bet", "betway": "Betway", "rebet": "Rebet",
    "espnbet": "ESPN BET",
}
NICKS = ("trail blazers", "blue jackets", "maple leafs", "red sox", "white sox",
         "blue jays", "red wings", "golden knights")
DISCLAIMER = [
    "THESE ARE RANKINGS",
    "NOT GUARANTEES. 21+",
    "Sportacular is NOT a sportsbook.",
    "Bet only where it is legal for you,",
    "and only what you can lose.",
]
CAPTION = (
    "sportacularanalytics.com. 21+. Sportacular is NOT a sportsbook. "
    "A score is NOT a guarantee. Bet only where it is legal for you, "
    "and only what you can lose."
)


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    raw = urllib.request.urlopen(req, timeout=90).read().decode("utf-8", "replace")
    return list(csv.DictReader(io.StringIO(raw)))


def num(value):
    try:
        if value is None or str(value).strip() == "":
            return None
        return float(value)
    except ValueError:
        return None


def phoenix_start(value, today):
    text = (value or "").strip()
    if not text:
        return None
    date_only = "T" not in text
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        when = datetime.fromisoformat(text)
    except ValueError:
        return None
    if when.tzinfo is None:
        when = when.replace(tzinfo=PHX if date_only else timezone.utc)
    when = when.astimezone(PHX)
    if when.date() != today:
        return None
    return when


def book_name(value):
    key = (value or "").strip().lower().replace(" ", "")
    if not key:
        return ""
    return BOOKS.get(key, value.strip().title())


def nick(name):
    text = (name or "").strip()
    low = text.lower()
    for ending in NICKS:
        if low.endswith(ending):
            return " ".join(w.capitalize() if w != "sox" else "Sox" for w in ending.split())
    if not text:
        return ""
    return text.split()[-1]


def american(value):
    number = num(value)
    if number is None:
        return None
    whole = int(number) if number == int(number) else number
    if number > 0:
        return f"+{whole}"
    if number < 0:
        return str(whole)
    return "EVEN"


def line_text(value):
    number = num(value)
    if number is None:
        return None
    text = f"{number:g}"
    return f"+{text}" if number > 0 else text


def score_text(value):
    return f"{float(value):.1f}"


def find_font():
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/Library/Fonts/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return path
    sys.exit("Could not find Arial or DejaVu Sans.")


def render_png(blocks, path, font_path):
    image = Image.new("RGB", (W, H), "black")
    draw = ImageDraw.Draw(image)
    cache = {}

    def face_for(size):
        if size not in cache:
            cache[size] = ImageFont.truetype(font_path, size)
        return cache[size]

    def layout(scale):
        sizes = {
            "title": max(28, round(54 * scale)),
            "body": max(24, round(48 * scale)),
            "disclaimer": max(20, round(32 * scale)),
        }
        gap_h = max(14, round(28 * scale))
        lead = max(6, round(10 * scale))
        laid = []
        total = 0
        for text, role in blocks:
            if role == "gap":
                laid.append(("gap", None, None, gap_h))
                total += gap_h
                continue
            size = sizes[role]
            face = face_for(size)
            box = draw.textbbox((0, 0), text, font=face)
            while size > 18 and box[2] - box[0] > MAX_TEXT_W:
                size -= 1
                face = face_for(size)
                box = draw.textbbox((0, 0), text, font=face)
            height = box[3] - box[1] + lead
            laid.append((text, face, box, height))
            total += height
        return laid, total

    safe_h = SAFE_BOTTOM - SAFE_TOP
    laid, total = layout(1)
    scale = 1.0
    while total > safe_h and scale > 0.55:
        scale = round(scale - 0.03, 2)
        laid, total = layout(scale)
    y = SAFE_TOP + max(0, (safe_h - total) // 2)
    for text, face, box, height in laid:
        if face is not None and text:
            ink_w = box[2] - box[0]
            x = (W - ink_w) / 2 - box[0]
            draw.text((x, y - box[1]), text, font=face, fill="white")
        y += height
    image.save(path)


def encode(png, mp4):
    subprocess.run(
        [
            "ffmpeg", "-y", "-loop", "1", "-i", str(png),
            "-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
            "-t", str(SECONDS), "-c:v", "libx264", "-pix_fmt", "yuv420p",
            "-r", "30", "-c:a", "aac", "-shortest", "-movflags", "+faststart",
            str(mp4),
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def top_rows(rows, score_key, price_of):
    ranked = []
    for row in rows:
        score = num(row.get(score_key))
        price = price_of(row)
        if score is None or price is None:
            continue
        ranked.append((score, abs(num(price)), book_name(row.get("Vendor")), row, american(price)))
    ranked.sort(key=lambda item: (-item[0], item[1], item[2]))
    picked = []
    seen = set()
    for score, _abs, book, row, price in ranked:
        key = (book, price, row.get("Game Id"), row.get("Away Team"), row.get("Home Team"))
        if key in seen:
            continue
        seen.add(key)
        picked.append((score, book, row, price))
        if len(picked) == 3:
            break
    return picked


def card(league, market, date_label, entries):
    title = [
        (f"Top {league} Game Odds", "title"),
        (f"{market} Sportacular Scores", "title"),
        (f"for {date_label}", "title"),
        ("", "gap"),
    ]
    body = []
    for lines in entries:
        for line in lines:
            body.append((line, "body"))
        body.append(("", "gap"))
    disclaimer = [(line, "disclaimer") for line in DISCLAIMER]
    return title + body + disclaimer


def total_entries(rows):
    def price_of(row):
        side = (row.get("Total Best Side") or "").strip()
        if side == "Over":
            return row.get("Total Over Odds")
        if side == "Under":
            return row.get("Total Under Odds")
        return None

    entries = []
    for score, book, row, price in top_rows(rows, "Total Sportacular Score", price_of):
        side = row["Total Best Side"].strip()
        mark = "O" if side == "Over" else "U"
        entries.append([
            f"{nick(row['Away Team'])}-{nick(row['Home Team'])} {mark}{line_text(row['Total Value']).lstrip('+')}",
            f"{book} {price}",
            f"Sportacular Score {score_text(score)}",
        ])
    return entries


def spread_entries(rows):
    def price_of(row):
        side = (row.get("Spread Best Side") or "").strip()
        if side == "Away":
            return row.get("Spread Away Odds")
        if side == "Home":
            return row.get("Spread Home Odds")
        return None

    entries = []
    for score, book, row, price in top_rows(rows, "Spread Sportacular Score", price_of):
        side = row["Spread Best Side"].strip()
        if side == "Away":
            team, number = row["Away Team"], row["Spread Away Value"]
        else:
            team, number = row["Home Team"], row["Spread Home Value"]
        if line_text(number) is None:
            continue
        entries.append([
            f"{nick(team)} {line_text(number)}",
            f"{book} {price}",
            f"Sportacular Score {score_text(score)}",
        ])
    return entries


def moneyline_entries(rows):
    def price_of(row):
        side = (row.get("Moneyline Best Side") or "").strip()
        if side == "Away":
            return row.get("Moneyline Away Odds")
        if side == "Home":
            return row.get("Moneyline Home Odds")
        return None

    entries = []
    for score, book, row, price in top_rows(rows, "Moneyline Sportacular Score", price_of):
        side = row["Moneyline Best Side"].strip()
        team = row["Away Team"] if side == "Away" else row["Home Team"]
        entries.append([
            f"({book}) {nick(team)} ML {price}",
            f"Sportacular Scores {score_text(score)}",
            f"{nick(row['Away Team'])} at {nick(row['Home Team'])}",
        ])
    return entries


def prop_label(value):
    return (value or "").replace("_", " ").strip()


def prop_entries(rows):
    def price_of(row):
        side = (row.get("Best Side") or "").strip()
        if side == "Over":
            return row.get("Over Odds") or row.get("Odds")
        if side == "Under":
            return row.get("Under Odds") or row.get("Odds")
        return None

    entries = []
    for score, book, row, price in top_rows(rows, "Sportacular Score", price_of):
        side = row["Best Side"].strip()
        number = line_text(row.get("Line Value"))
        if number is None:
            continue
        entries.append([
            f"{row['Player Name'].strip()} {prop_label(row.get('Prop Type'))} {side} {number.lstrip('+')}",
            f"{book} {price}",
            f"Sportacular Score {score_text(score)}",
        ])
    return entries


def prop_card(league, date_label, entries):
    blocks = [
        (f"Top {league} Player Props", "title"),
        ("Sportacular Scores", "title"),
        (f"for {date_label}", "title"),
        ("", "gap"),
    ]
    for lines in entries:
        for line in lines:
            blocks.append((line, "body"))
        blocks.append(("", "gap"))
    blocks.extend((line, "disclaimer") for line in DISCLAIMER)
    return blocks


def main():
    today = datetime.now(PHX).date()
    date_label = f"{today.month}/{today.day}/{today.strftime('%y')}"
    long_date = today.strftime("%B ") + f"{today.day}, {today.year}"
    out = Path.home() / "Desktop" / "Sportacular Videos" / today.isoformat()
    if len(sys.argv) > 1:
        out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    font_path = find_font()
    notes = []
    for league, odds_url, props_url in SHEETS:
        try:
            odds = [r for r in fetch(odds_url) if phoenix_start(r.get("Game Date"), today)]
            props = [r for r in fetch(props_url) if phoenix_start(r.get("Game Date"), today)]
        except Exception as exc:
            print(f"{league}: sheet failed ({exc})")
            continue
        if not odds and not props:
            print(f"No {league} games today")
            continue
        markets = [
            ("Total", total_entries(odds), False),
            ("Spread", spread_entries(odds), False),
            ("Moneyline", moneyline_entries(odds), False),
            ("Player Props", prop_entries(props), True),
        ]
        for market, entries, is_prop in markets:
            if not entries:
                print(f"{league} {market}: nothing to show")
                continue
            blocks = prop_card(league, date_label, entries) if is_prop else card(league, market, date_label, entries)
            stem = f"{league} {'Player Props' if is_prop else 'Game Odds - ' + market} - {long_date}"
            png = out / f"{stem}.png"
            mp4 = out / f"{stem}.mp4"
            render_png(blocks, png, font_path)
            encode(png, mp4)
            title = f"{league} {'Player Props' if is_prop else 'Game Odds'} | {long_date}"
            notes.append(f"{mp4.name}\nYouTube title: {title}\nCaption: {CAPTION}\n")
            print(f"Made {mp4.name}")
    (out / "upload.txt").write_text(
        "Post these on Instagram and YouTube. Do not post the odds cards on TikTok.\n\n"
        + "\n".join(notes),
        encoding="utf-8",
    )
    print(f"\nSaved in {out}")


if __name__ == "__main__":
    main()