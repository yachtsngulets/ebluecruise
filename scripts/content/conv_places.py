import json, re, subprocess, sys, glob, os
SRC = {
 ('greece', None): '/mnt/project-files/Greece sayfası.docx',
 ('croatia', None): '/mnt/project-files/Croatia sayfası.docx',
 ('greece', 'kos'): '/mnt/project-files/Kos sayfası.docx',
 ('greece', 'mykonos'): '/mnt/project-files/Mykonos sayfası.docx',
 ('greece', 'patmos'): '/mnt/project-files/Patmos sayfası.docx',
 ('greece', 'rhodes'): '/mnt/project-files/Rhodes sayfası.docx',
 ('greece', 'santorini'): '/mnt/project-files/Santorini sayfası.docx',
 ('croatia', 'split'): '/mnt/project-files/Split sayfası.docx',
 ('croatia', 'dubrovnik'): '/mnt/project-files/Dubrovnik sayfası.docx',
}
JUNK = [r'Daha fazla bilgi için yan paneli tıklayarak açın', r'yapay zekayla üretilmiş', r'Kaynak:[^\n]*']
DUBROVNIK_INTRO = ("Dubrovnik, the walled \"Pearl of the Adriatic\", rises from the sea at the southern tip of Croatia. "
  "Its marble streets, Baroque churches and 2 km of medieval city walls make it one of the Mediterranean's most "
  "photographed old towns, and the perfect start or finish for a gulet cruise through the Elafiti Islands, Mljet and Korčula.")
out = []
for (country, place), f in SRC.items():
    md = subprocess.run(['pandoc', f, '-t', 'markdown-smart', '--wrap=none'], capture_output=True, text=True).stdout
    for j in JUNK: md = re.sub(j, '', md)
    flat = md.replace('\\\n', '\n')
    t = re.search(r'Title:\s*(.+?)(?:\s*Description:|\n)', flat)
    d = re.search(r'Description:\s*(.+?)(?:\n|$)', flat)
    seo_title = t.group(1).strip() if t else ''
    seo_desc = d.group(1).strip().rstrip('\\').strip() if d else ''
    extra_h1 = None
    mm = re.search(r'\s*(\w+ Travel Destination Guide)\s*$', seo_desc)
    if mm:
        extra_h1 = mm.group(1); seo_desc = seo_desc[:mm.start()].strip()
    # drop meta: everything up to and including the Description line
    body = flat[d.end():] if d else flat
    body = re.sub(r'^\s*\\?\s*$', '', body, flags=re.M)
    # first heading / bold line = H1
    lines = [l for l in body.split('\n') if l.strip()]
    if extra_h1:
        h1, rest = extra_h1, '\n'.join(lines)
    else:
        h1 = re.sub(r'[#*]', '', lines[0]).strip() if lines else seo_title
        rest = '\n'.join(lines[1:]) if lines else ''
    if place == 'dubrovnik':
        h1 = 'Dubrovnik Travel Destination Guide'
        rest = re.sub(r'^.*?(How Far is Dubrovnik Airport\?)', DUBROVNIK_INTRO + '\n\n### \\1', body, count=1, flags=re.S)
    # normalise headings: bold-only lines and "### " -> "## "
    rest = re.sub(r'^\*\*(.+?)\*\*\s*$', r'## \1', rest, flags=re.M)
    rest = re.sub(r'^#{1,6}\s*', '## ', rest, flags=re.M)
    # plain-text question lines -> headings
    rest = re.sub(r'^(?!## |- |\s)([A-Z][^\n]{5,120}\?)\s*$', r'## \1', rest, flags=re.M)
    rest = re.sub(r'\n{2,}', '\n\n', '\n\n'.join(rest.split('\n')))
    rest = re.sub(r'\\(["\'])', r'\1', rest)
    faq = []
    for sec in re.split(r'\n(?=## )', rest):
        if sec.startswith('## ') and '?' in sec.split('\n',1)[0]:
            q, _, a = sec[3:].partition('\n')
            a = re.sub(r'\s+', ' ', a.replace('*', '')).strip()
            if a: faq.append({'q': q.strip(), 'a': a})
    slug = place or country
    name = (place or country).title()
    seo_title = (f"{name} Blue Cruise Destinations: Islands & Harbours to Visit" if place is None
                 else f"{name} Guide: Blue Cruise Stops, Beaches & Travel Tips")
    out.append(dict(slug=slug, country=country, isCountry=place is None, name=name, h1=h1,
                    seoTitle=seo_title, seoDescription=seo_desc, body=rest.strip(), faq=faq))
    print(slug, '|', seo_title, '|', h1, '| faq', len(faq), '| chars', len(rest))
json.dump(out, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
