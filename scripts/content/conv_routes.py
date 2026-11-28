import json, re, subprocess, sys, glob, os, unicodedata
srcs = glob.glob('/mnt/project-files/from *.docx') + glob.glob('/mnt/user-data/uploads/*-from_*.docx')
COUNTRY = {'bodrum':'turkey','bozburun':'turkey','fethiye':'turkey','marmaris':'turkey','gocek':'turkey',
           'kos':'greece','rhodes':'greece','split':'croatia','dubrovnik':'croatia'}
NICE = {'gocek':'Göcek','north dodecanese':'North Dodecanese','south dodecanese':'South Dodecanese',
        'kas kalkan kekova':'Kaş, Kalkan & Kekova','gokova':'Gulf of Gökova'}
def nice(s): return NICE.get(s, s.title())
def clean(t):
    t = re.sub(r'\\(.)', r'\1', t)
    t = re.sub(r'\*\*|__', '', t)
    t = re.sub(r'^\s*>\s?', '', t, flags=re.M)
    t = re.sub(r'\s+', ' ', t).strip()
    return t
out = {}
for f in srcs:
    base = os.path.basename(f)
    base = re.sub(r'^[0-9a-f]{8}-', '', base)[:-5].replace('_', ' ').lower().strip()
    m = re.match(r'from (\w+) to (.+?)$', base)
    start, rest = m.group(1), m.group(2)
    ret = re.match(r'(.+?) and return to (\w+)$', rest)
    via, end = (ret.group(1), ret.group(2)) if ret else (None, rest)
    slug = re.sub(r'[^a-z0-9]+', '-', base).strip('-')
    md = subprocess.run(['pandoc', f, '-t', 'markdown-smart', '--wrap=none'], capture_output=True, text=True).stdout
    days = list(re.finditer(r'\*\*\s*Day\s*(\d+)\s*[:\-–]?\s*(.*?)\*\*', md))
    if not days:
        days = list(re.finditer(r'^\s*-?\s*Day\s*(\d+)\s*[:\-–]\s*(.*)$', md, re.M))
    head = md[:days[0].start()] if days else md
    head = re.sub(r'\\\n', '\n\n', head)
    lines = [l for l in head.split('\n\n') if clean(l).strip('- ')]
    orig_title = clean(lines[0]) if lines else base
    intro = ' '.join(clean(l) for l in lines[1:])
    itin = []
    for i, d in enumerate(days):
        body = md[d.end(): days[i+1].start() if i+1 < len(days) else len(md)]
        body = re.sub(r'^\s*-\s*$', '', body, flags=re.M)
        itin.append({'day': int(d.group(1)), 'title': clean(d.group(2)).rstrip(':'), 'text': clean(body).lstrip('-').strip()})
    nm = re.search(r'(\d+)\s*Night', orig_title, re.I)
    nights = int(nm.group(1)) if nm else max(len(itin)-1, 1)
    roundtrip = bool(ret) or start == end
    S, E = nice(start), nice(end)
    if ret:
        name = f"{S} to {nice(via)} and Back"
        seo = f"{S} to {nice(via)} Blue Cruise | {nights}-Night Round Trip"
    elif roundtrip:
        name = f"{S} Round Trip"
        seo = f"{S} Round Trip Blue Cruise | {nights}-Night Gulet Route"
    else:
        name = f"{S} to {E}"
        seo = f"{S} to {E} Blue Cruise | {nights}-Night One-Way Gulet Route"
    desc = (intro[:150].rsplit(' ', 1)[0] + '…') if len(intro) > 155 else intro
    out[slug] = dict(slug=slug, country=COUNTRY[start], port=start, startPort=S, endPort=E if not ret else S,
                     via=nice(via) if via else None, nights=nights, roundTrip=roundtrip, name=name,
                     h1=f"{name} Blue Cruise", seoTitle=seo, seoDescription=desc, originalTitle=orig_title,
                     intro=intro, days=itin)
    if len(itin) < 3: print('WARN few days', slug, len(itin), file=sys.stderr)
routes = sorted(out.values(), key=lambda r: (r['country'], r['port'], r['slug']))
json.dump(routes, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
print(len(routes))
for r in routes: print(r['country'], r['port'], r['slug'], r['nights'], len(r['days']), '|', r['seoTitle'])
