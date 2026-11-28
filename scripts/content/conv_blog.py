"""Convert the 'How to Charter: blog yazısı N.docx' drafts into src/content/blog.json."""
import glob, json, re, subprocess, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else "src/content/blog.json"
JUNK = [r"!\[[^\]]*\]\([^)]*\)(\{[^}]*\})?", r"\[[^\]]*yapay zekayla[^\]]*\]", r"Kaynak:[^\n]*", r"Daha fazla bilgi için[^\n]*", r"\(\d+ karakter\)"]
def slugify(t):
    t = t.lower().replace("’", "").replace("'", "")
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")
posts = []
for f in sorted(glob.glob("/mnt/project-files/How to Charter*blog yaz*.docx"), key=lambda p: int(re.search(r"(\d+)\s*\.docx", p).group(1))):
    n = int(re.search(r"(\d+)\s*\.docx", f).group(1))
    md = subprocess.run(["pandoc", "-f", "docx", f, "-t", "markdown-smart", "--wrap=none"], capture_output=True, text=True).stdout
    for j in JUNK: md = re.sub(j, "", md)
    md = md.replace("\\\n", "\n")
    lines = [l.rstrip() for l in md.split("\n")]
    lines = [l for l in lines if l.strip() not in ("", "\\")]
    title = re.sub(r"[*#\\]", "", lines[0]).strip()
    desc = ""
    body = []
    for l in lines[1:]:
        plain = re.sub(r"[*\\]", "", l).strip()
        if re.match(r"blog \d+:", plain.lower()): break  # draft 6 also holds copies of drafts 7-10
        if plain.lower().startswith("meta description:"):
            desc = desc or plain.split(":", 1)[1].strip(); continue
        if plain.lower().startswith("header:"): continue
        if plain == title: continue
        # bold-only line => heading
        m = re.fullmatch(r"\*\*(.+?)\*\*:?", l.strip())
        if m and len(m.group(1)) < 120:
            body.append(f"## {m.group(1).strip().rstrip(':')}"); continue
        body.append(l)
    text = "\n\n".join(body)
    text = re.sub(r"\n\n(?=[-*] )", "\n", text)  # keep list items together
    if not desc:
        first = re.sub(r"[*_]", "", body[0])
        desc = re.split(r"(?<=[.!?])\s", first)[0][:158]
    words = len(re.findall(r"\w+", text))
    posts.append({"n": n, "slug": slugify(title), "title": title, "description": desc, "body": text, "minutes": max(2, round(words / 200))})
json.dump(posts, open(OUT, "w"), ensure_ascii=False, indent=1)
for p in posts: print(p["n"], p["slug"], p["minutes"], "|", p["description"][:70])
