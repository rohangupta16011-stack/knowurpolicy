"""v2 carousel renderer: visual slide types, plain-language layout (1080x1350).

usage: python3 -I render_v2.py posts_v2.json "<out dir>" "<tmp dir>" [post ...]

posts_v2.json: {"post": [slide, ...]}; each slide is {"type": ..., ...}:
  cover   kicker, title, sub, emoji
  stat    title, big, label, note, emoji
  bill    title, rows [[label, amount, cls]], note      cls: "", cut, total, ins, you
  list    title, items [[emoji, text]], note
  compare title, left {head, items, bad}, right {head, items}
  doc     title, path, clause (html, use <mark>), note
  time    title, points [[when, text, cls]], note       cls: "", hot
  steps   title, items [text], note
  cta     title, sub, button
Every slide may add "term": ["word", "plain meaning"] for a jargon explainer chip.
"""
import sys, json, os, subprocess

CH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;font-family:'Helvetica Neue',Arial,sans-serif;color:#0A2540;background:#FAF8F5;position:relative;overflow:hidden}
.dark{background:#0A2540;color:#FAF8F5}
.hd{position:absolute;top:56px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:30px;letter-spacing:.5px}
.hd .dots{display:flex;gap:10px}.hd .dots i{width:16px;height:16px;border-radius:50%;background:#D9D2C5}.hd .dots i.on{background:#E08A00;width:40px;border-radius:8px}
.dark .hd .dots i{background:#2C4A6B}.dark .hd .dots i.on{background:#F5A524}
.main{position:absolute;top:150px;left:80px;right:80px;bottom:190px;display:flex;flex-direction:column;justify-content:center}
h1{font-family:'Arial Black','Helvetica Neue',sans-serif;font-weight:900;font-size:76px;line-height:1.06;letter-spacing:-1.5px}
h2{font-family:'Arial Black','Helvetica Neue',sans-serif;font-weight:900;font-size:62px;line-height:1.08;letter-spacing:-1px;margin-bottom:44px}
.a{color:#E08A00}.dark .a{color:#F5A524}
.kicker{display:inline-block;align-self:flex-start;background:#F5A524;color:#0A2540;font-weight:900;font-size:30px;padding:12px 26px;border-radius:40px;margin-bottom:40px;letter-spacing:.5px}
.sub{font-size:44px;line-height:1.35;margin-top:40px;color:#C9D4E0}
.emo{font-size:150px;line-height:1;margin-bottom:30px}
.card{background:#fff;border-radius:34px;padding:46px 50px;box-shadow:0 10px 0 #EDE6D9}
.note{font-size:38px;line-height:1.38;margin-top:38px;color:#33475E}.note b{color:#0A2540}
.big{font-family:'Arial Black',sans-serif;font-size:150px;line-height:1;color:#E08A00;letter-spacing:-3px}
.label{font-size:44px;font-weight:700;margin-top:18px;line-height:1.3}
table{width:100%;border-collapse:collapse;font-size:38px}
td{padding:20px 0;border-bottom:2px dashed #E3DCCD}td:last-child{text-align:right;font-weight:800;white-space:nowrap;padding-left:20px}
tr.cut td{color:#B3261E}tr.cut td:last-child:before{content:'✂ '}
tr.total td{border-top:5px solid #0A2540;border-bottom:none;font-weight:900}
tr.ins td{color:#0A6640;font-weight:800;border-bottom:none}
tr.you td{background:#0A2540;color:#F5A524;font-weight:900;font-size:46px;border:none;padding:24px 24px}
tr.you td:first-child{border-radius:20px 0 0 20px}tr.you td:last-child{border-radius:0 20px 20px 0}
.li{display:flex;align-items:center;gap:34px;background:#fff;border-radius:28px;padding:30px 36px;margin-bottom:22px;font-size:40px;line-height:1.3;box-shadow:0 8px 0 #EDE6D9}
.li .e{font-size:64px;flex:none;width:80px;text-align:center}
.cmp{display:flex;gap:26px}.cmp>div{flex:1;border-radius:30px;padding:38px 34px;font-size:36px;line-height:1.35}
.cmp .bad{background:#FBE9E7}.cmp .good{background:#E6F4EC}
.cmp h3{font-size:40px;font-weight:900;margin-bottom:24px}.cmp .bad h3{color:#B3261E}.cmp .good h3{color:#0A6640}
.cmp p{margin-bottom:18px}
.doc{background:#fff;border-radius:24px;border:3px solid #E3DCCD;overflow:hidden}
.doc .path{background:#EFEAE0;font-size:30px;font-weight:700;padding:20px 34px;color:#5B6B7C}
.doc .body{padding:40px 38px;font-family:Georgia,serif;font-size:38px;line-height:1.5;color:#3C4A59}
mark{background:#FFE29A;color:#0A2540;padding:2px 6px;border-radius:6px;font-weight:700}
.tl{position:relative;padding-left:70px}.tl:before{content:'';position:absolute;left:22px;top:20px;bottom:20px;width:6px;background:#E3DCCD;border-radius:3px}
.pt{position:relative;margin-bottom:40px}.pt:before{content:'';position:absolute;left:-62px;top:10px;width:30px;height:30px;border-radius:50%;background:#0A2540}
.pt.hot:before{background:#E08A00;box-shadow:0 0 0 10px #FCE3B8}
.pt .w{font-family:'Arial Black',sans-serif;font-size:50px;line-height:1.1}.pt.hot .w{color:#E08A00}
.pt .x{font-size:38px;line-height:1.35;margin-top:8px;color:#33475E}
.st{display:flex;gap:30px;align-items:flex-start;margin-bottom:34px;font-size:42px;line-height:1.32}
.st .n{flex:none;width:76px;height:76px;border-radius:50%;background:#0A2540;color:#F5A524;font-family:'Arial Black',sans-serif;font-size:40px;display:flex;align-items:center;justify-content:center}
.term{margin-top:34px;background:#0A2540;color:#FAF8F5;border-radius:24px;padding:24px 32px;font-size:32px;line-height:1.35}
.term b{color:#F5A524}
.dark .term{background:#163556}
.btn{display:inline-block;align-self:flex-start;background:#F5A524;color:#0A2540;font-family:'Arial Black',sans-serif;font-size:46px;padding:30px 50px;border-radius:60px;margin-top:50px}
.ft{position:absolute;bottom:0;left:0;right:0;height:130px;display:flex;justify-content:space-between;align-items:center;padding:0 80px;font-weight:800;font-size:32px;background:#0A2540;color:#FAF8F5}
.ft span{background:#F5A524;color:#0A2540;padding:12px 26px;border-radius:40px;font-size:30px}
.dark .ft{background:#071A2E}
"""

def term(s):
    t = s.get("term")
    return f'<div class=term><b>{t[0]}</b> = {t[1]}</div>' if t else ""

def body(s):
    T = s["type"]; note = f'<div class=note>{s["note"]}</div>' if s.get("note") else ""
    if T == "cover":
        return (f'<div class=kicker>{s["kicker"]}</div>' if s.get("kicker") else "") + \
               (f'<div class=emo>{s["emoji"]}</div>' if s.get("emoji") else "") + \
               f'<h1>{s["title"]}</h1><div class=sub>{s.get("sub","")}</div>'
    if T == "stat":
        return f'<h2>{s["title"]}</h2><div class=card>' + \
               (f'<div style="font-size:90px;margin-bottom:10px">{s["emoji"]}</div>' if s.get("emoji") else "") + \
               f'<div class=big>{s["big"]}</div><div class=label>{s["label"]}</div></div>{note}'
    if T == "bill":
        rows = "".join(f'<tr class="{c}"><td>{l}</td><td>{a}</td></tr>' for l, a, c in s["rows"])
        return f'<h2>{s["title"]}</h2><div class=card><table>{rows}</table></div>{note}'
    if T == "list":
        it = "".join(f'<div class=li><span class=e>{e}</span><span>{t}</span></div>' for e, t in s["items"])
        return f'<h2>{s["title"]}</h2>{it}{note}'
    if T == "compare":
        L, R = s["left"], s["right"]
        col = lambda d, c: f'<div class={c}><h3>{d["head"]}</h3>' + "".join(f"<p>{x}</p>" for x in d["items"]) + "</div>"
        return f'<h2>{s["title"]}</h2><div class=cmp>{col(L,"bad")}{col(R,"good")}</div>{note}'
    if T == "doc":
        return f'<h2>{s["title"]}</h2><div class=doc><div class=path>📄 {s["path"]}</div><div class=body>{s["clause"]}</div></div>{note}'
    if T == "time":
        pts = "".join(f'<div class="pt {c}"><div class=w>{w}</div><div class=x>{x}</div></div>' for w, x, c in s["points"])
        return f'<h2>{s["title"]}</h2><div class=tl>{pts}</div>{note}'
    if T == "steps":
        it = "".join(f'<div class=st><div class=n>{i}</div><div>{t}</div></div>' for i, t in enumerate(s["items"], 1))
        return f'<h2>{s["title"]}</h2>{it}{note}'
    if T == "cta":
        return f'<h1>{s["title"]}</h1><div class=sub>{s.get("sub","")}</div><div class=btn>{s["button"]}</div>'
    raise ValueError(T)

def render(name, slides, out, tmp):
    os.makedirs(f"{out}/{name}", exist_ok=True); n = len(slides)
    for i, s in enumerate(slides, 1):
        dark = s["type"] in ("cover", "cta")
        dots = "".join(f'<i class="{"on" if j == i else ""}"></i>' for j in range(1, n + 1))
        foot = "Swipe →" if i == 1 else ("Free check: knowurpolicy.info" if i == n else "Save for later")
        h = (f"<!DOCTYPE html><meta charset=utf-8><style>{CSS}</style><body class='{'dark' if dark else ''}'>"
             f"<div class=hd>KnowUrPolicy<div class=dots>{dots}</div></div>"
             f"<div class=main>{body(s)}{term(s)}</div>"
             f"<div class=ft>@knowurpolicy<span>{foot}</span></div></body>")
        hp, png = f"{tmp}/{name}{i}.html", f"{tmp}/{name}{i}.png"
        open(hp, "w").write(h)
        subprocess.run([CH, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1080,1350",
                        f"--screenshot={png}", "file://" + hp], capture_output=True, timeout=60)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "92", png,
                        "--out", f"{out}/{name}/slide{i}.jpg"], capture_output=True)
    print(name, n)

if __name__ == "__main__":
    spec = json.load(open(sys.argv[1])); out, tmp = sys.argv[2], sys.argv[3]
    only = set(sys.argv[4:]); os.makedirs(tmp, exist_ok=True)
    for k, v in spec.items():
        if not only or k in only:
            render(k, v, out, tmp)
