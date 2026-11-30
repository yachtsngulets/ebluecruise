"""Draw a sea-route map (SVG) for each itinerary.

Coastline: land.geojson, built by extract_land.py from GSHHG full resolution (LGPL).
Keep the "Coastline: GSHHG" credit in the SVG.
Each route lists its night stops (keys of PLACES). The line between stops is found with
A* over a sea grid, so it goes around peninsulas instead of over land.
Run: python3 scripts/maps/route_maps.py [slug ...]  -> public/maps/<slug>.svg
"""
import heapq, json, math, sys, os
from shapely.geometry import shape, box, Point
from shapely.ops import unary_union, nearest_points
from shapely.prepared import prep

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
PLACES = json.load(open(os.path.join(HERE, "places.json")))   # key -> [lat, lon, label]
ROUTES = json.load(open(os.path.join(HERE, "route_stops.json")))  # slug -> [keys]

W, H = 720, 540

LAND = json.load(open(os.path.join(HERE, "land.geojson")))["coordinates"]

def load_land(bbox):
    """Clamp every ring to the box (keeps the shape inside the box exact) and union."""
    from shapely.geometry import Polygon
    x0, y0, x1, y1 = bbox.bounds
    parts = []
    for poly in LAND:
        ring = poly[0]
        xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
        if max(xs) < x0 or min(xs) > x1 or max(ys) < y0 or min(ys) > y1: continue
        r = []
        for x, y in ring:
            q = (min(max(x, x0), x1), min(max(y, y0), y1))
            if not r or r[-1] != q: r.append(q)
        if len(r) >= 4:
            g = Polygon(r).buffer(0)
            if not g.is_empty: parts.append(g)
    return unary_union(parts)

def frame(stops):
    lats = [PLACES[k][0] for k in stops]; lons = [PLACES[k][1] for k in stops]
    clat = (max(lats) + min(lats)) / 2; k = math.cos(math.radians(clat))
    # width/height in "km-ish" units; pad and fit to W:H
    w = (max(lons) - min(lons)) * k; h = max(lats) - min(lats)
    w, h = max(w, 0.12), max(h, 0.09)
    w *= 1.45; h *= 1.35
    if w / h < W / H: w = h * W / H
    else: h = w * H / W
    cx = (max(lons) + min(lons)) / 2; cy = clat
    return cx - w / k / 2, cy - h / 2, cx + w / k / 2, cy + h / 2

def main(slugs):
    os.makedirs(os.path.join(ROOT, "public/maps"), exist_ok=True)
    for slug in slugs:
        path_keys = [k.lstrip("~") for k in ROUTES[slug]]
        stops = [k for k in ROUTES[slug] if not k.startswith("~")]
        x0, y0, x1, y1 = frame(path_keys)
        bbox = box(x0 - .3, y0 - .3, x1 + .3, y1 + .3)
        land = load_land(bbox)
        pl = prep(land.buffer(0.0012))
        px = lambda lon, lat: ((lon - x0) / (x1 - x0) * W, (y1 - lat) / (y1 - y0) * H)
        # sea grid
        N = 520; M = int(N * H / W)
        dx = (x1 - x0) / N; dy = (y1 - y0) / M
        sea = [[not pl.contains(Point(x0 + (i + .5) * dx, y1 - (j + .5) * dy)) for i in range(N)] for j in range(M)]
        def cell(lon, lat):
            return min(N - 1, max(0, int((lon - x0) / dx))), min(M - 1, max(0, int((y1 - lat) / dy)))
        def snap(lon, lat):
            p = Point(lon, lat)
            if land.buffer(0.0012).contains(p):
                q = nearest_points(land.buffer(0.006).exterior if land.geom_type == "Polygon" else land.buffer(0.006).boundary, p)[0]
                lon, lat = q.x, q.y
            i, j = cell(lon, lat)
            if not sea[j][i]:
                best = min(((a - i) ** 2 + (b - j) ** 2, a, b) for b in range(max(0, j - 25), min(M, j + 26)) for a in range(max(0, i - 25), min(N, i + 26)) if sea[b][a])
                i, j = best[1], best[2]
            return i, j
        def astar(s, t):
            openq = [(0, s)]; came = {s: None}; g = {s: 0}
            while openq:
                _, c = heapq.heappop(openq)
                if c == t: break
                for di in (-1, 0, 1):
                    for dj in (-1, 0, 1):
                        if not di and not dj: continue
                        n = (c[0] + di, c[1] + dj)
                        if not (0 <= n[0] < N and 0 <= n[1] < M) or not sea[n[1]][n[0]]: continue
                        # prefer staying a little off the coast
                        coast = sum(1 for a in (-2, 0, 2) for b in (-2, 0, 2) if 0 <= n[0]+a < N and 0 <= n[1]+b < M and not sea[n[1]+b][n[0]+a])
                        ng = g[c] + math.hypot(di, dj) * (1 + 0.15 * coast)
                        if ng < g.get(n, 1e18):
                            g[n] = ng; came[n] = c
                            heapq.heappush(openq, (ng + math.hypot(n[0] - t[0], n[1] - t[1]), n))
            path = []; c = t
            while c is not None: path.append(c); c = came.get(c)
            return path[::-1]
        path_cells = [snap(PLACES[k][1], PLACES[k][0]) for k in path_keys]
        cells = [c for k, c in zip(ROUTES[slug], path_cells) if not k.startswith("~")]
        pts = []
        for a, b in zip(path_cells, path_cells[1:]):
            seg = astar(a, b) if a != b else [a]
            pts.extend(seg if not pts else seg[1:])
        # smooth: keep every 3rd point, chaikin twice
        P = [((i + .5) * W / N, (j + .5) * H / M) for i, j in pts][::5] + [((pts[-1][0] + .5) * W / N, (pts[-1][1] + .5) * H / M)]
        for _ in range(2):
            Q = [P[0]]
            for p, q in zip(P, P[1:]):
                Q += [(.75 * p[0] + .25 * q[0], .75 * p[1] + .25 * q[1]), (.25 * p[0] + .75 * q[0], .25 * p[1] + .75 * q[1])]
            P = Q + [P[-1]]
        route_d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in P)

        def ring(coords):
            return "M" + " L".join("%.1f,%.1f" % px(x, y) for x, y in coords) + "Z"
        polys = [land] if land.geom_type == "Polygon" else list(getattr(land, "geoms", []))
        land_d = ""
        for g in polys:
            if g.geom_type != "Polygon": continue
            g = g.simplify(0.0008)
            land_d += ring(g.exterior.coords) + "".join(ring(r.coords) for r in g.interiors)

        # stop markers: number = day; merge repeated places
        marks = {}
        for d, (k, c) in enumerate(zip(stops, cells)):
            x, y = (c[0] + .5) * W / N, (c[1] + .5) * H / M
            marks.setdefault(k, [x, y, []])[2].append(d)
        out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Route map">',
               '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#8ccbe6"/></linearGradient></defs>',
               f'<rect width="{W}" height="{H}" fill="url(#s)"/>',
               f'<path d="{land_d}" fill="#f3eddc" stroke="#d8cba8" stroke-width="1.2" fill-rule="evenodd"/>',
               f'<path d="{route_d}" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>',
               f'<path d="{route_d}" fill="none" stroke="#f26b4f" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round" stroke-linejoin="round"/>']
        boxes = [(x - 16, y - 16, x + 16, y + 16) for x, y, _ in marks.values()]
        boxes.append((4, H - 42, 180, H))  # brand tag
        route_pts = P[::4]
        def cost(bx):
            c = 0
            if bx[0] < 4 or bx[2] > W - 4 or bx[1] < 4 or bx[3] > H - 4: c += 10000
            c += 3000 * sum(1 for o in boxes if bx[0] < o[2] and bx[2] > o[0] and bx[1] < o[3] and bx[3] > o[1])
            # keep clear of other markers so a name is never read as the wrong stop
            c += 400 * sum(1 for (mx, my, _) in marks.values() if (mx, my) != (cur[0], cur[1]) and bx[0] - 34 < mx < bx[2] + 34 and bx[1] - 26 < my < bx[3] + 26)
            c += 4 * sum(1 for (px_, py_) in route_pts if bx[0] - 3 < px_ < bx[2] + 3 and bx[1] - 3 < py_ < bx[3] + 3)
            return c
        labels = []; dots = []
        for k, (x, y, days) in marks.items():
            cur = (x, y)
            label = PLACES[k][2]
            first = days[0] == 0 or days[-1] == len(stops) - 1
            r = 15 if first else 13
            dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{"#0b2a4a" if first else "#1f6fa8"}" stroke="#fff" stroke-width="2.5"/>')
            num = "⚓" if first else ",".join(str(d) for d in days)
            dots.append(f'<text x="{x:.1f}" y="{y + 4:.1f}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="700" fill="#fff">{num}</text>')
            tw = len(label) * 10.6 + 22
            cands = []
            for d in (0, 12, 26, 44, 64):
                cands += [(x + 19 + d, y - 15), (x - 19 - d - tw, y - 15), (x - tw / 2, y - 50 - d), (x - tw / 2, y + 20 + d),
                          (x + 14 + d, y - 46 - d), (x - 14 - d - tw, y - 46 - d), (x + 14 + d, y + 16 + d), (x - 14 - d - tw, y + 16 + d)]
            # small penalty for distance so the label stays near its marker
            pick = min(cands, key=lambda c: cost((c[0], c[1], c[0] + tw, c[1] + 30)) + 1.5 * max(0.0, c[0] - x - 20, x - (c[0] + tw) - 20) + 1.5 * max(0.0, abs(c[1] + 15 - y) - 16))
            boxes.append((pick[0], pick[1], pick[0] + tw, pick[1] + 30))
            fill = "#f26b4f" if first else "#0b2a4a"
            # leader line when the name sits away from its marker
            nx = min(max(x, pick[0]), pick[0] + tw); ny = min(max(y, pick[1]), pick[1] + 30)
            if math.hypot(nx - x, ny - y) > 24:
                labels.append(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{nx:.1f}" y2="{ny:.1f}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'
                              f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{nx:.1f}" y2="{ny:.1f}" stroke="{fill}" stroke-width="2" stroke-linecap="round"/>')
            labels.append(f'<rect x="{pick[0]:.1f}" y="{pick[1]:.1f}" width="{tw:.1f}" height="30" rx="15" fill="{fill}" opacity=".92"/>'
                          f'<text x="{pick[0] + tw / 2:.1f}" y="{pick[1] + 21:.1f}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="17.5" font-weight="600" fill="#fff">{label}</text>')
        # watermark: faint brand across the middle (under the labels) and a clear tag bottom-left
        wm = (f'<text x="{W / 2}" y="{H / 2}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-18 {W / 2} {H / 2})" '
              f'font-family="Georgia,serif" font-size="64" font-weight="700" fill="#0b2a4a" opacity=".07">ebluecruise.com</text>')
        out.append(wm)
        out.extend(labels)
        out.extend(dots)
        out.append(f'<rect x="8" y="{H - 38}" width="168" height="30" rx="15" fill="#0b2a4a" opacity=".9"/>'
                   f'<text x="92" y="{H - 18}" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#fff">'
                   f'e<tspan fill="#f6c343">blue</tspan>cruise<tspan font-size="12" font-weight="400">.com</tspan></text>')
        out.append(f'<text x="{W - 6}" y="{H - 6}" text-anchor="end" font-family="Arial,sans-serif" font-size="11" fill="#33536f" opacity=".8">Coastline: GSHHG</text>')
        out.append("</svg>")
        open(os.path.join(ROOT, f"public/maps/{slug}.svg"), "w").write("\n".join(out))
        print(slug, len(pts), "cells")

if __name__ == "__main__":
    main(sys.argv[1:] or list(ROUTES))
    import hashlib  # slug -> content hash, used as ?v= so browsers never show an old map
    d = os.path.join(ROOT, "public/maps")
    done = {f[:-4]: hashlib.md5(open(os.path.join(d, f), "rb").read()).hexdigest()[:8] for f in sorted(os.listdir(d)) if f.endswith(".svg")}
    json.dump(done, open(os.path.join(ROOT, "src/content/route-maps.json"), "w"), indent=1)
