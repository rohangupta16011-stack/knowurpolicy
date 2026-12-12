"""Faceless 9:16 Reels: big text frames -> MP4 with fades and a gentle zoom.

usage: python3 -I make_faceless.py reels.json "<out dir>" "<tmp dir>" [reel-id ...]

reels.json: { "id": {"title": "...", "frames": ["html", ...]} }
Frame 1 is the hook (larger type). The last frame is the CTA.
Classes: a = amber highlight, s = small line, big = huge number.
Each frame's on-screen time scales with its word count. Audio is a silent
track; add trending audio in the Instagram app before posting.
"""
import sys, json, os, re, subprocess

CH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CSS = """*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:#0A2540;color:#FAF8F5;font-family:'Helvetica Neue',Arial,sans-serif;overflow:hidden;position:relative}
.top{position:absolute;top:300px;left:130px;right:150px;display:flex;justify-content:space-between;font-weight:700;font-size:36px;color:#F5C77E}
.top span{color:#8FA3B8}
.wrap{position:absolute;top:420px;bottom:690px;left:130px;right:150px;display:flex;flex-direction:column;justify-content:center}
.t{font-family:'Arial Black','Helvetica Neue',sans-serif;font-weight:900;font-size:78px;line-height:1.15;letter-spacing:-1px}
.hook .t{font-size:92px}
.t p{margin-bottom:34px}
.a{color:#F5A524}
.s{display:block;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:500;font-size:50px;line-height:1.35;color:#C9D4E0;margin-top:10px}
.big{font-size:136px;color:#F5A524;display:block;line-height:1.05}
.bar{position:absolute;top:0;left:0;height:14px;background:#F5A524}
.foot{position:absolute;bottom:600px;left:130px;font-size:36px;font-weight:700;color:#8FA3B8}
"""

def words(html):
    return len(re.sub(r"<[^>]+>", " ", html).split())

def render(rid, reel, out, tmp):
    frames = reel["frames"]; n = len(frames)
    jpgs, durs = [], []
    for i, f in enumerate(frames, 1):
        cls = "hook" if i == 1 else ""
        foot = "Follow for 1 clause a day" if i < n else "Link in bio · knowurpolicy.info"
        html = (f"<!DOCTYPE html><meta charset=utf-8><style>{CSS}</style>"
                f"<div class=bar style='width:{round(1080*i/n)}px'></div>"
                f"<div class=top>KnowUrPolicy<span>@knowurpolicy</span></div>"
                f"<div class='wrap {cls}'><div class=t>{f}</div></div><div class=foot>{foot}</div>")
        hp = f"{tmp}/{rid}-{i}.html"; png = f"{tmp}/{rid}-{i}.png"; jpg = f"{tmp}/{rid}-{i}.jpg"
        open(hp, "w").write(html)
        subprocess.run([CH, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        "--window-size=1080,1920", f"--screenshot={png}", "file://" + hp],
                       capture_output=True, timeout=60)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "92", png, "--out", jpg],
                       capture_output=True)
        jpgs.append(jpg)
        durs.append(round(min(5.5, max(2.2, 1.0 + words(f) * 0.32)), 2))
    durs[-1] = max(durs[-1], 3.5)
    fade = 0.35
    args, fc = [], []
    for i, (j, d) in enumerate(zip(jpgs, durs)):
        frames_n = int((d + fade) * 30)
        args += ["-i", j]  # single image; zoompan below emits exactly frames_n frames
        fc.append(f"[{i}]scale=1188:2112,zoompan=z='min(1+0.0006*on,1.06)':x='iw/2-(iw/zoom/2)':"
                  f"y='ih/2-(ih/zoom/2)':d={frames_n}:s=1080x1920:fps=30,setsar=1,format=yuv420p[v{i}]")
    prev, off = "v0", durs[0]
    for i in range(1, n):
        fc.append(f"[{prev}][v{i}]xfade=transition=fade:duration={fade}:offset={off:.2f}[x{i}]")
        prev = f"x{i}"; off += durs[i]
    dst = f"{out}/{rid}.mp4"
    cmd = ["ffmpeg", "-loglevel", "error", "-y"] + args + [
        "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-filter_complex", ";".join(fc),
        "-map", f"[{prev}]", "-map", f"{n}:a", "-shortest", "-c:v", "libx264", "-preset", "medium",
        "-crf", "20", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-movflags", "+faststart", dst]
    subprocess.run(cmd, check=True)
    subprocess.run(["cp", jpgs[0], f"{out}/{rid}-cover.jpg"])
    print(f"{rid}: {n} frames, {sum(durs):.1f}s -> {dst}")

if __name__ == "__main__":
    spec = json.load(open(sys.argv[1])); out = sys.argv[2]; tmp = sys.argv[3]
    only = set(sys.argv[4:])
    os.makedirs(out, exist_ok=True); os.makedirs(tmp, exist_ok=True)
    for rid, reel in spec.items():
        if not only or rid in only:
            render(rid, reel, out, tmp)
