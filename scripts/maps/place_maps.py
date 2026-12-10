"""Draw a location map (SVG) for each travel guide page, in the same style as the route maps.

Shows where the place is: a large marker for the place and small labels for the main nearby ports.
Static SVG, so no third-party map, no cookies and no extra JavaScript.
Run: python3 scripts/maps/place_maps.py [slug ...]  -> public/maps/place-<slug>.svg
"""
import hashlib, json, math, os, sys
from shapely.geometry import box

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from route_maps import ROOT, W, H, load_land  # noqa: E402

# Guide slug -> [lat, lon, label, frame width in degrees of longitude]
GUIDES = {
    "bodrum": [37.0344, 27.4305, "Bodrum", 1.5],
    "gokova": [36.94, 27.95, "Gulf of Gökova", 1.5],
    "marmaris": [36.8505, 28.279, "Marmaris", 1.5],
    "bozburun": [36.6928, 28.0443, "Bozburun", 1.3],
    "gocek": [36.7506, 28.9406, "Göcek", 1.3],
    "fethiye": [36.6215, 29.1064, "Fethiye", 1.3],
    "kas": [36.1983, 29.6383, "Kaş & Kekova", 1.4],
    "kos": [36.8933, 27.2889, "Kos", 1.6],
    "patmos": [37.3214, 26.5446, "Patmos", 1.6],
    "rhodes": [36.4510, 28.2278, "Rhodes", 1.8],
    "mykonos": [37.4467, 25.3289, "Mykonos", 1.8],
    "santorini": [36.4167, 25.4318, "Santorini", 1.8],
    "split": [43.5081, 16.4402, "Split", 1.6],
    "dubrovnik": [42.6507, 18.0944, "Dubrovnik", 1.6],
    "butterfly-valley": [36.5267, 29.0993, "Butterfly Valley", 0.9],
    "oludeniz": [36.549, 29.115, "Ölüdeniz", 0.9],
    "kekova-sunken-city": [36.185, 29.86, "Kekova Sunken City", 0.9],
    "sedir-island": [36.975, 28.234, "Sedir Island", 0.9],
    "gemiler-island": [36.5562, 29.064, "Gemiler Island", 0.9],
    "tersane-island": [36.676, 28.9157, "Tersane Island", 0.9],
    "cleopatras-bath": [36.645, 28.895, "Cleopatra's Bath", 0.9],
    "orak-island": [36.969, 27.695, "Orak Island", 0.9],
    "english-harbour": [36.948, 28.17, "English Harbour", 0.9],
    "knidos": [36.686, 27.375, "Knidos", 0.9],
    "sarsala-bay": [36.668, 28.8, "Sarsala Bay", 0.9],
    "bedri-rahmi-bay": [36.63, 28.9, "Bedri Rahmi Bay", 0.9],
    "yassica-islands": [36.695, 28.935, "Yassıca Islands", 0.9],
    "karaada": [37.005, 27.46, "Karaada", 0.9],
    "seven-islands-gokova": [36.935, 28.06, "Seven Islands", 0.9],
    "cokertme": [37.003, 27.8, "Çökertme", 0.9],
    "bozukkale": [36.57, 28.02, "Bozukkale", 0.9],
    "selimiye": [36.71, 28.09, "Selimiye", 0.9],
    "dalyan": [36.834, 28.642, "Dalyan", 0.9],
    "palamutbuku": [36.67, 27.5, "Palamutbükü", 0.9],
}

# Nearby ports shown for orientation (only those inside the frame).
CONTEXT = {
    "Bodrum": (37.0344, 27.4305), "Marmaris": (36.8505, 28.279), "Bozburun": (36.6928, 28.0443), "Datça": (36.7263, 27.6874),
    "Göcek": (36.7506, 28.9406), "Fethiye": (36.6215, 29.1064), "Kalkan": (36.2647, 29.4142), "Kaş": (36.1983, 29.6383),
    "Akyaka": (37.0547, 28.3253), "Kos": (36.8933, 27.2889), "Rhodes": (36.4510, 28.2278), "Symi": (36.6167, 27.8378),
    "Patmos": (37.3214, 26.5446), "Leros": (37.1500, 26.8500), "Kalymnos": (36.9500, 26.9833), "Nisyros": (36.5900, 27.1700),
    "Lindos": (36.0917, 28.0883), "Mykonos": (37.4467, 25.3289), "Naxos": (37.1036, 25.3766), "Paros": (37.0853, 25.1500),
    "Santorini": (36.4167, 25.4318), "Ios": (36.7230, 25.2820), "Split": (43.5081, 16.4402), "Hvar": (43.1729, 16.4411),
    "Brač": (43.3300, 16.6500), "Vis": (43.0617, 16.1833), "Korčula": (42.9600, 17.1350), "Dubrovnik": (42.6507, 18.0944),
    "Mljet": (42.7500, 17.5500), "Kekova": (36.1850, 29.8600), "Ölüdeniz": (36.5490, 29.1150), "Dalyan": (36.8340, 28.6420), "Trogir": (43.5170, 16.2510),
}


def frame(lat, lon, width):
    k = math.cos(math.radians(lat))
    h = width * k * H / W
    return lon - width / 2, lat - h / 2, lon + width / 2, lat + h / 2


def pill(x, y, text, fill, size):
    tw = len(text) * size * 0.6 + 22
    hgt = size + 13
    return tw, hgt, (f'<rect x="{x:.1f}" y="{y:.1f}" width="{tw:.1f}" height="{hgt}" rx="{hgt / 2}" fill="{fill}" opacity=".92"/>'
                     f'<text x="{x + tw / 2:.1f}" y="{y + hgt * 0.7:.1f}" text-anchor="middle" font-family="Inter,Arial,sans-serif" '
                     f'font-size="{size}" font-weight="600" fill="#fff">{text}</text>')


def draw(slug):
    lat, lon, label, width = GUIDES[slug]
    esc = label.replace("&", "&amp;")
    x0, y0, x1, y1 = frame(lat, lon, width)
    land = load_land(box(x0, y0, x1, y1))
    px = lambda lo, la: ((lo - x0) / (x1 - x0) * W, (y1 - la) / (y1 - y0) * H)

    def ring(coords):
        return "M" + " L".join("%.1f,%.1f" % px(x, y) for x, y in coords) + "Z"
    land_d = ""
    for g in ([land] if land.geom_type == "Polygon" else list(getattr(land, "geoms", []))):
        if g.geom_type != "Polygon": continue
        g = g.simplify(0.0015)
        land_d += ring(g.exterior.coords) + "".join(ring(r.coords) for r in g.interiors)

    mx, my = px(lon, lat)
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Map: where {esc} is">',
           '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#8ccbe6"/></linearGradient></defs>',
           f'<rect width="{W}" height="{H}" fill="url(#s)"/>',
           f'<path d="{land_d}" fill="#f3eddc" stroke="#d8cba8" stroke-width="1.2" fill-rule="evenodd"/>',
           f'<text x="{W / 2}" y="{H / 2}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-18 {W / 2} {H / 2})" '
           f'font-family="Georgia,serif" font-size="64" font-weight="700" fill="#0b2a4a" opacity=".07">ebluecruise.com</text>']
    tw, hgt, _ = pill(0, 0, label, "#0b2a4a", 19)
    lx = min(max(mx - tw / 2, 8), W - tw - 8); ly = my - 56 - hgt if my - 56 - hgt > 8 else my + 12
    taken = [(lx - 6, ly - 4, lx + tw + 6, ly + hgt + 4), (mx - 20, my - 54, mx + 20, my + 4), (4, H - 42, 180, H)]
    small = []
    for name, (la, lo) in CONTEXT.items():
        if name in label or label in name: continue
        x, y = px(lo, la)
        if not (30 < x < W - 30 and 30 < y < H - 50): continue
        if math.hypot(x - mx, y - my) < 55: continue
        tw = len(name) * 7.8 + 16
        for bx, by in ((x + 9, y - 10), (x - 9 - tw, y - 10), (x - tw / 2, y + 9), (x - tw / 2, y - 31)):
            b = (bx, by, bx + tw, by + 22)
            if b[0] > 4 and b[2] < W - 4 and b[1] > 4 and b[3] < H - 4 and not any(b[0] < o[2] and b[2] > o[0] and b[1] < o[3] and b[3] > o[1] for o in taken):
                taken.append(b)
                small.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="#1f6fa8" stroke="#fff" stroke-width="2"/>'
                             f'<rect x="{bx:.1f}" y="{by:.1f}" width="{tw:.1f}" height="22" rx="11" fill="#ffffff" opacity=".85"/>'
                             f'<text x="{bx + tw / 2:.1f}" y="{by + 15.5:.1f}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="600" fill="#0b2a4a">{name}</text>')
                break
    out.extend(small)
    # main marker: a map pin with the place name above it
    out.append(f'<path d="M{mx:.1f},{my:.1f} c-4,-12 -16,-20 -16,-32 a16,16 0 1 1 32,0 c0,12 -12,20 -16,32z" fill="#f26b4f" stroke="#fff" stroke-width="3"/>'
               f'<circle cx="{mx:.1f}" cy="{my - 32:.1f}" r="6" fill="#fff"/>')
    out.append(pill(lx, ly, label, "#0b2a4a", 19)[2].replace(">" + label + "<", ">" + esc + "<"))
    out.append(f'<rect x="8" y="{H - 38}" width="168" height="30" rx="15" fill="#0b2a4a" opacity=".9"/>'
               f'<text x="92" y="{H - 18}" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#fff">'
               f'e<tspan fill="#f6c343">blue</tspan>cruise<tspan font-size="12" font-weight="400">.com</tspan></text>')
    out.append(f'<text x="{W - 6}" y="{H - 6}" text-anchor="end" font-family="Arial,sans-serif" font-size="11" fill="#33536f" opacity=".8">Coastline: GSHHG</text>')
    out.append("</svg>")
    path = os.path.join(ROOT, f"public/maps/place-{slug}.svg")
    open(path, "w").write("\n".join(out))
    return hashlib.md5(open(path, "rb").read()).hexdigest()[:8]


if __name__ == "__main__":
    out = os.path.join(ROOT, "src/content/place-maps.json")
    done = json.load(open(out)) if os.path.exists(out) else {}
    for s in sys.argv[1:] or list(GUIDES):
        done[s] = draw(s)
        print(s, done[s])
    json.dump(dict(sorted(done.items())), open(out, "w"), indent=1)
