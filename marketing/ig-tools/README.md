# Instagram slide tools

Render 1080×1350 carousel slides from `posts.json` with headless Chrome (handles ₹ and arrows), then a 9:16 Reel from any slide folder.

```
python3 -I make_carousels.py posts.json "<out dir>" "<tmp html dir>" slide.css
python3 -I make_reel.py "<slide folder>" <slide count> "<out>.mp4"
ffmpeg -i in.mp4 -c:v libx264 -pix_fmt yuv420p -c:a copy out.mp4   # IG-safe pixel format
```

posts.json: `{ "post-name": [[title_html, body_html, is_cover], ...] }`. Classes: `a` amber, `big` large, `ul/li` green ticks, `table` with `tr.t/.g/.r` for bill totals.

Posting via instagram.com: pick **4:5** for carousels and **9:16** for Reels in the crop step (default is 1:1). "Schedule content" toggle sits under the caption. A scheduling failure ("could not be scheduled") succeeded on retry.
