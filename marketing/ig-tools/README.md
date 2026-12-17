# Instagram slide tools

Render 1080×1350 carousel slides from `posts.json` with headless Chrome (handles ₹ and arrows), then a 9:16 Reel from any slide folder.

```
python3 -I make_carousels.py posts.json "<out dir>" "<tmp html dir>" slide.css
python3 -I make_reel.py "<slide folder>" <slide count> "<out>.mp4"
ffmpeg -i in.mp4 -c:v libx264 -pix_fmt yuv420p -c:a copy out.mp4   # IG-safe pixel format
```

posts.json: `{ "post-name": [[title_html, body_html, is_cover], ...] }`. Classes: `a` amber, `big` large, `ul/li` green ticks, `table` with `tr.t/.g/.r` for bill totals.

Posting via instagram.com: pick **4:5** for carousels and **9:16** for Reels in the crop step (default is 1:1). "Schedule content" toggle sits under the caption. A scheduling failure ("could not be scheduled") succeeded on retry.

## Faceless Reels (9:16, kinetic text)
Scripts live in `faceless.json` (`{id: {title, frames: [html, ...]}}`; frame 1 = hook, last = CTA; classes `a`, `s`, `big`).

Animated (HyperFrames, word-by-word reveal; project in `../reels-hf`, needs Node 22.19+ and ffmpeg):
```
python3 -I build_hf.py faceless.json <id> ../reels-hf
export HYPERFRAMES_FFPROBE_PATH=~/Developer/.tools/ffprobe/node_modules/ffprobe-static/bin/darwin/arm64/ffprobe HYPERFRAMES_FFMPEG_PATH=/usr/local/bin/ffmpeg
cd ../reels-hf && npx -y hyperframes@0.10.36 check && npx -y hyperframes@0.10.36 render -q delivery -o "<out>/<id>.mp4"
```
Static fallback (no Node): `python3 -I make_faceless.py faceless.json "<out dir>" "<tmp>" [id ...]`

Both export silent video: add trending audio in the Instagram app, then share to Facebook.
Text is kept inside Instagram's safe area (clear of the top bar, caption and buttons).

## v2 carousels (visual, plain-language)
`python3 -I render_v2.py posts_v2.json "<out dir>" "<tmp>" [post ...]`. Slide types: cover, stat, bill, list, compare, doc, time, steps, cta; any slide can add `"term": [word, meaning]` for a jargon explainer. Output used: Desktop "IG Posts/v2/<post>/slideN.jpg".
