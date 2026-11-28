"""Merge mirya_photos.tsv (photos + short descriptions from miryaguletcharter.com) into yachts.json."""
import json, re, sys
BASE = "https://miryaguletcharter.com"
tsv, path = sys.argv[1], sys.argv[2]
yachts = json.load(open(path))
# Boats Barış withdrew from the fleet
import os
removed_file = os.path.join(os.path.dirname(tsv), "removed_yachts.txt")
removed = {l.strip() for l in open(removed_file) if l.strip()} if os.path.exists(removed_file) else set()
yachts = [y for y in yachts if y["slug"] not in removed]
by = {y["slug"]: y for y in yachts}
for line in open(tsv, encoding="utf-8"):
    slug, url, imgs, desc = line.rstrip("\n").split("\t")
    y = by[slug]
    y["images"] = [f"{BASE}/wp-content/uploads/{p}" for p in imgs.split("|") if p]
    y["miryaUrl"] = BASE + url
    y["summary"] = re.sub(r"\s*Rates from [^.]*\.", "", desc).strip()
    if not y.get("lengthM"):
        m = re.search(r"(\d+(?:[.,]\d+)?)\s?(?:m\b|mt\b|meters|-meter)", desc)
        if m:
            y["lengthM"] = float(m.group(1).replace(",", "."))
# Extra boats and photos from other partner sites (scripts/content/extra_yachts.json)
extra_file = os.path.join(os.path.dirname(tsv), "extra_yachts.json")
for e in (json.load(open(extra_file)) if os.path.exists(extra_file) else []):
    e = dict(e)
    if "mirya" in e:  # mirya trawler photos follow a fixed naming pattern
        n = e.pop("mirya")
        e["images"] = [f"{BASE}/wp-content/uploads/2026/11/{n}-{i}.jpg" for i in range(1, 6)]
        e["miryaUrl"] = f"{BASE}/{n}/"
    if e["slug"] in removed:
        continue
    if e.pop("update", False):
        by[e["slug"]].update(e)
    elif e["slug"] not in by:
        e.setdefault("cabinsLabel", str(e["cabins"]))
        e.setdefault("source", None)
        yachts.append(e); by[e["slug"]] = e
# One category per boat: wooden = Gulet, modern sailing = Motorsailer, big fibreglass = Motor Yacht
CATEGORY = {"Gulet": "gulet", "Motorsailer": "motorsailer", "Sailing Yacht": "motorsailer", "Motoryacht": "motor-yacht",
            "Motor Yacht": "motor-yacht", "Small Cruise Ship": "motor-yacht", "Trawler": "trawler", "Catamaran": "catamaran", "Bareboat": "bareboat"}
for y in yachts:
    y.setdefault("images", [])
    if y["type"] == "Motoryacht": y["type"] = "Motor Yacht"
    y["category"] = CATEGORY[y["type"]]
json.dump(yachts, open(path, "w"), ensure_ascii=False, indent=2)
print(sum(1 for y in yachts if y["images"]), "with photos")
