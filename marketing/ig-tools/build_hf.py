"""Build a HyperFrames composition (kinetic text, 9:16) from one reel in faceless.json.

usage: python3 -I build_hf.py faceless.json <reel-id> <hyperframes project dir>
then:  cd <project dir> && npx hyperframes check && npx hyperframes render -o <out>.mp4
"""
import sys, json, re

spec = json.load(open(sys.argv[1])); rid = sys.argv[2]; proj = sys.argv[3]
frames = spec[rid]["frames"]; n = len(frames)

def words(h): return len(re.sub(r"<[^>]+>", " ", h).split())
durs = [round(min(5.0, max(2.4, 1.2 + words(f) * 0.3)), 2) for f in frames]
durs[-1] = max(durs[-1], 3.8)
total = round(sum(durs), 2)

scenes, t = [], 0.0
for i, (f, d) in enumerate(zip(frames, durs)):
    cls = "scene hook" if i == 0 else ("scene cta" if i == n - 1 else "scene")
    scenes.append(f'<div class="clip {cls}" id="s{i}" data-start="{t:.2f}" data-duration="{d}" '
                  f'data-track-index="1"><div class="t">{f}</div></div>')
    t += d

html = f"""<!doctype html>
<html lang="en" data-resolution="portrait">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
:root{{--ground:#0A2540;--ink:#FAF8F5;--amber:#F5A524;--muted:#8FA3B8}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1080px;height:1920px;overflow:hidden;background:var(--ground)}}
#root{{width:100%;height:100%;position:relative;font-family:'Helvetica Neue',Arial,sans-serif;color:var(--ink)}}
#glow{{position:absolute;width:1400px;height:1400px;left:-160px;top:260px;border-radius:50%;
  background:radial-gradient(circle,rgba(245,165,36,.16),rgba(10,37,64,0) 60%)}}
.brand{{position:absolute;top:300px;left:130px;right:150px;display:flex;justify-content:space-between;
  font-weight:700;font-size:36px;color:#F5C77E;z-index:3}}
.brand span{{color:var(--muted)}}
#bar{{position:absolute;top:0;left:0;height:14px;width:1080px;background:var(--amber);transform-origin:left center;z-index:3}}
.foot{{position:absolute;bottom:600px;left:130px;font-size:36px;font-weight:700;color:var(--muted);z-index:3}}
.scene{{position:absolute;top:420px;bottom:690px;left:130px;right:150px;display:flex;flex-direction:column;justify-content:center;z-index:2}}
.t{{font-family:'Arial Black','Helvetica Neue',sans-serif;font-weight:900;font-size:78px;line-height:1.15;letter-spacing:-1px}}
.hook .t{{font-size:92px}}
.t p{{margin-bottom:34px}}
.a{{color:var(--amber)}}
.s{{display:block;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:50px;line-height:1.35;color:#C9D4E0;margin-top:14px}}
.big{{font-size:136px;color:var(--amber);display:block;line-height:1.05}}
.w{{display:inline-block;will-change:transform,opacity}}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1080" data-height="1920">
  <div id="glow"></div>
  <div id="bar"></div>
  <div class="brand">KnowUrPolicy<span>@knowurpolicy</span></div>
  {''.join(scenes)}
  <div class="foot" id="foot">Follow for 1 clause a day · Link in bio</div>
</div>
<script>
// Wrap every word in a span (deterministic, runs once before the timeline is built).
document.querySelectorAll('.scene .t').forEach(function(root){{
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), nodes=[];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function(node){{
    var parts=node.textContent.split(/(\\s+)/), frag=document.createDocumentFragment();
    parts.forEach(function(p){{
      if(!p) return;
      if(/^\\s+$/.test(p)){{ frag.appendChild(document.createTextNode(p)); return; }}
      var s=document.createElement('span'); s.className='w'; s.textContent=p; frag.appendChild(s);
    }});
    node.parentNode.replaceChild(frag,node);
  }});
}});
window.__timelines = window.__timelines || {{}};
var tl = gsap.timeline({{ paused: true }});
var durs = {json.dumps(durs)}, t = 0;
tl.fromTo('#bar', {{scaleX:0}}, {{scaleX:1, duration:{total}, ease:'none'}}, 0);
tl.fromTo('#glow', {{x:0, y:0, scale:1}}, {{x:220, y:-160, scale:1.15, duration:{total}, ease:'sine.inOut'}}, 0);
durs.forEach(function(d,i){{
  var sel='#s'+i, ws=document.querySelectorAll(sel+' .w');
  tl.fromTo(ws, {{opacity:0, y:46, scale:0.96}}, {{opacity:1, y:0, scale:1, duration:0.34, ease:'power3.out', stagger:Math.min(0.07, 0.9/ws.length)}}, t+0.05);
  tl.fromTo(sel+' .big', {{scale:0.6}}, {{scale:1, duration:0.5, ease:'back.out(2.2)'}}, t+0.35);
  if(i<durs.length-1) tl.to(sel+' .t', {{opacity:0, y:-30, duration:0.25, ease:'power2.in'}}, t+d-0.28);
  t+=d;
}});
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body>
</html>
"""
open(f"{proj}/index.html", "w").write(html)
print(f"{rid}: {n} scenes, {total}s")
