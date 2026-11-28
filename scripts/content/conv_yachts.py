"""TEKNE LİSTESİ.xlsx -> src/content/yachts.json"""
import json, re, sys, openpyxl
wb = openpyxl.load_workbook(sys.argv[1], data_only=True)
def slugify(s): return re.sub(r'[^a-z0-9]+', '-', s.lower().translate(str.maketrans('çğıöşüâ', 'cgiosua'))).strip('-')
def titlecase(s):
    s = s.strip().translate(str.maketrans('İ', 'I'))
    return ' '.join(w if re.fullmatch(r'[IVX]+|RTT|KMB|II', w) else w.capitalize() for w in s.split())
def kind(url, name):
    u = (url or '').lower()
    for k, v in [('trawler', 'Trawler'), ('motor-sailer', 'Motorsailer'), ('motor-yacht', 'Motoryacht'), ('motoryacht', 'Motoryacht'),
                 ('sailing-yacht', 'Sailing Yacht'), ('cruise-ship', 'Small Cruise Ship')]:
        if k in u: return v
    return 'Gulet'
PORT = {'FETHIYE': 'fethiye', 'FETHİYE': 'fethiye', 'MARMARIS': 'marmaris', 'MARMARİS': 'marmaris', 'BODRUM': 'bodrum', 'RHODES': 'rhodes', 'KOS': 'kos'}
lengths, yachts = {}, []
# lengths for the big Turkish gulets are listed (duplicated) on the GREECE sheet
for r in wb['GREECE'].iter_rows(min_row=4, values_only=True):
    if r[1] and isinstance(r[2], (int, float)): lengths[r[1].strip()] = r[2]
group = None
for r in wb['TURKIYE'].iter_rows(min_row=4, values_only=True):
    if r[0]: group = str(r[0])
    if not r[1]: continue
    m = re.match(r'(\d+)(?:-(\d+))?', group)
    lo, hi = int(m.group(1)), int(m.group(2) or m.group(1))
    name = r[1].strip()
    yachts.append(dict(name=titlecase(name), country='turkey', port=PORT[r[2].strip()], cabins=lo if lo == hi else None,
                       cabinsLabel=f"{lo}–{hi}" if lo != hi else str(lo), lengthM=lengths.get(name), guests=lo * 2 if lo == hi else None,
                       type=kind(r[3], name), source=r[3]))
for r in wb['GREECE'].iter_rows(min_row=4, values_only=True):
    if r[1] and isinstance(r[0], int):
        yachts.append(dict(name=titlecase(r[1]), country='greece', port=PORT[r[3].strip()], cabins=r[0], cabinsLabel=str(r[0]),
                           lengthM=r[2], guests=r[0] * 2, type=kind(r[4], r[1]), source=r[4]))
for r in wb['CROATIA'].iter_rows(min_row=4, values_only=True):
    if r[1] and isinstance(r[3], int):
        yachts.append(dict(name=titlecase(r[1]).replace('Ii Mare', 'Il Mare'), country='croatia', port='split', cabins=r[3], cabinsLabel=str(r[3]),
                           lengthM=r[2], guests=r[4], type=kind(r[5], r[1]), source=r[5]))
seen = set()
for y in yachts:
    s = slugify(y['name']); s = s if s not in seen else f"{s}-{y['country']}"; seen.add(s); y['slug'] = s
json.dump(yachts, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(yachts), Counter((y['country'], y['port']) for y in yachts), Counter(y['type'] for y in yachts))
