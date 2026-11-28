import json, re, subprocess, sys
SRC = {'turkey': '/mnt/project-files/Turkey.docx',
       'greece': '/mnt/user-data/uploads/fae0cca2-Greece.docx',
       'croatia': '/mnt/user-data/uploads/a9e70361-Croatia.docx',
       '_index': '/mnt/user-data/uploads/383d45ba-Itinenaries.docx'}
out = {}
for k, f in SRC.items():
    md = subprocess.run(['pandoc', f, '-t', 'markdown-smart', '--wrap=none'], capture_output=True, text=True).stdout
    md = re.sub(r'!\[[^\]]*\]\([^)]*\)(\{[^}]*\})?', '', md)          # images
    md = re.sub(r'^.*(yapay zekayla üretilmiş|Kaynak:).*$', '', md, flags=re.M)
    md = re.sub(r'^\[[^\]]*\]\s*$', '', md, flags=re.M)
    md = md.split('ebluecruise.com/itineraries')[0]                  # Turkey: drop URL plan list
    md = re.sub(r'^Itineraries Sayfası.*$', '', md, flags=re.M)
    md = re.sub(r'^\*\*(.+?)\*\*\s*$', r'## \1', md, flags=re.M)
    md = re.sub(r'\\(["\'])', r'\1', md).replace('\\\n', '\n')
    md = re.sub(r'^#+\s*$', '', md, flags=re.M)
    md = re.sub(r'\n{3,}', '\n\n', md).strip()
    out[k] = md
    print(k, len(md)); print(md[:300].replace('\n', ' / ')); print()
json.dump(out, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
