#!/usr/bin/env python3
"""Publish builds to the live preview page, byte for byte.

  python3 preview/publish.py "Label=/path/to/BUILD.html" ["Label=/path/..."]

Copies each file unchanged into preview/, adds it to the top of the landing page,
pushes to main, then waits until GitHub Pages serves exactly the same bytes.
A published file is never overwritten: a changed build needs a new file name.
"""
import datetime, hashlib, html, json, pathlib, re, subprocess, sys, time, urllib.parse, urllib.request
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
BASE = "https://fuqyu2.github.io/mattmcdermitt/preview/"
LIST = HERE / "builds.json"
sha = lambda b: hashlib.sha256(b).hexdigest()
git = lambda *a: subprocess.run(["git", "-C", str(ROOT), *a], check=True)

def page(builds):
    rows = "\n".join(
        f'<a href="{urllib.parse.quote(b["file"])}"><b>{html.escape(b["label"])}</b><i>{html.escape(b["date"])}</i></a>'
        for b in builds)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Previews">
<meta name="theme-color" content="#000000">
<title>Matt McDermitt: previews</title>
<style>
*{{box-sizing:border-box;margin:0}}
html{{background:#000;color:#fff;font-family:-apple-system,"Helvetica Neue",Arial,sans-serif;-webkit-text-size-adjust:100%}}
body{{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;max-width:720px;margin:auto;
padding:max(32px,env(safe-area-inset-top)) max(24px,env(safe-area-inset-right)) max(32px,env(safe-area-inset-bottom)) max(24px,env(safe-area-inset-left))}}
h1{{font-size:17px;font-weight:500;margin-bottom:28px}}
a{{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:22px 0;border-top:1px solid #333;color:#fff;text-decoration:none;-webkit-tap-highlight-color:transparent}}
a:last-child{{border-bottom:1px solid #333}}
b{{font-size:clamp(40px,13vw,76px);line-height:1;font-weight:700;letter-spacing:-.035em;overflow-wrap:anywhere;min-width:0}}
i{{font-style:normal;font-size:14px;color:#9a9a9a;white-space:nowrap}}
a:active b,a:focus-visible b{{color:#9fd0ff}}
</style>
</head>
<body>
<h1>Matt McDermitt</h1>
<nav>
{rows}
</nav>
<script>
/* Any build dropped into preview/ on GitHub shows up here by itself, newest name first, even without publish.py */
fetch('https://api.github.com/repos/fuqyu2/mattmcdermitt/contents/preview').then(r=>r.ok?r.json():[]).then(l=>{{
  const nav=document.querySelector('nav'),have=new Set([...nav.children].map(a=>decodeURIComponent(a.getAttribute('href'))));
  l.filter(f=>f.type==='file'&&/\\.html$/i.test(f.name)&&f.name!=='index.html'&&!have.has(f.name)).forEach(f=>{{
    const a=document.createElement('a'),b=document.createElement('b'),i=document.createElement('i');
    a.href=encodeURIComponent(f.name);b.textContent=f.name.replace(/\\.html$/i,'').replace(/[-_]+/g,' ');i.textContent='New';a.append(b,i);nav.prepend(a);}});
}}).catch(()=>{{}});
</script>
</body>
</html>
'''

def get(url):
    r = urllib.request.Request(url, headers={"Cache-Control": "no-cache"})
    with urllib.request.urlopen(r, timeout=60) as f: return f.read()

def main(args):
    if not args: sys.exit(__doc__)
    builds = json.loads(LIST.read_text()) if LIST.exists() else []
    d = datetime.date.today(); new = []
    for a in args:
        label, _, src = a.partition("=")
        src = pathlib.Path(src); data = src.read_bytes()
        name = re.sub(r"^[0-9a-f]{8}-", "", src.name)      # the prefix an upload adds
        dst = HERE / name
        if name in ("index.html", "builds.json", "publish.py"): sys.exit(f"reserved name: {name}")
        if dst.exists() and dst.read_bytes() != data: sys.exit(f"{name} is already published with other contents: use a new file name")
        dst.write_bytes(data)
        if not any(b["file"] == name for b in builds):
            new.append({"label": label, "file": name, "date": f"{d:%b} {d.day}", "sha256": sha(data)})
    builds = new + builds
    LIST.write_text(json.dumps(builds, indent=1) + "\n")
    (HERE / "index.html").write_text(page(builds))
    git("add", "preview")
    if subprocess.run(["git", "-C", str(ROOT), "diff", "--cached", "--quiet"]).returncode:
        git("commit", "-qm", "Preview: " + ", ".join(b["label"] for b in new or builds[:1]))
        git("-c", "push.negotiate=true", "push", "-q", "origin", "HEAD:main")
    want = {"": sha((HERE / "index.html").read_bytes()), **{b["file"]: b["sha256"] for b in builds[:max(len(new), len(args))]}}
    end = time.time() + 540
    while want and time.time() < end:
        for k in list(want):
            try:
                if sha(get(BASE + urllib.parse.quote(k) + f"?v={int(time.time())}")) == want[k]:
                    print("LIVE, identical:", BASE + urllib.parse.quote(k), flush=True); del want[k]
            except Exception: pass
        if want: time.sleep(10)
    if want: sys.exit("not live yet: " + ", ".join(k or "landing page" for k in want))

main(sys.argv[1:])
