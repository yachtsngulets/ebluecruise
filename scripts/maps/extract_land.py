"""Build scripts/maps/land.geojson (not in git, ~10 MB) from GSHHG full-resolution coastlines.

  pip download --no-deps basemap-data-hires -d /tmp/bm && cd /tmp/bm && unzip -q *.whl -d x
  python3 scripts/maps/extract_land.py /tmp/bm/x/mpl_toolkits/basemap_data
"""
import json, os, sys
import numpy as np

src = sys.argv[1]
raw = open(os.path.join(src, "gshhs_f.dat"), "rb").read()
X0, Y0, X1, Y1 = 12, 34, 30.5, 46  # Adriatic to the Turkish Riviera
out = []
for line in open(os.path.join(src, "gshhsmeta_f.dat")):
    f = line.split()
    level, south, north, off, cnt = int(f[0]), float(f[3]), float(f[4]), int(f[5]), int(f[6])
    if level != 1 or north < Y0 or south > Y1:
        continue
    a = np.frombuffer(raw[off:off + cnt], dtype="<f4").reshape(-1, 2).astype(float)
    if a[:, 0].max() < X0 or a[:, 0].min() > X1:
        continue
    a[:, 0] = a[:, 0].clip(X0, X1); a[:, 1] = a[:, 1].clip(Y0, Y1)
    a = np.round(a, 5)
    keep = np.ones(len(a), bool); keep[1:] = np.any(a[1:] != a[:-1], axis=1)
    a = a[keep]
    if len(a) >= 4:
        out.append([a.tolist()])
dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), "land.geojson")
json.dump({"type": "MultiPolygon", "coordinates": out}, open(dst, "w"), separators=(",", ":"))
print(len(out), "polygons")
