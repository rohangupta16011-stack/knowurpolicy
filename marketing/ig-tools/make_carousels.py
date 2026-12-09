import sys,json,subprocess,os
spec=json.load(open(sys.argv[1])); base=sys.argv[2]; tmp=sys.argv[3]
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CSS=open(sys.argv[4]).read()
for name,slides in spec.items():
    out=f"{base}/{name}"; os.makedirs(out,exist_ok=True); n=len(slides)
    for i,(t,b,cover) in enumerate(slides,1):
        foot="Swipe →" if i==1 else ("knowurpolicy.info" if i==n else "Save this for later")
        h=f"<!DOCTYPE html><meta charset=utf-8><style>{CSS}</style><div class=bar></div><div class=hd>KnowUrPolicy<span>{i}/{n}</span></div><h1 class={'c' if cover else ''}>{t}</h1><div class=rule></div><div class=b>{b}</div><div class=ft>@knowurpolicy<span>{foot}</span></div>"
        hp=f"{tmp}/{name}{i}.html"; open(hp,"w").write(h); png=f"{tmp}/{name}{i}.png"
        subprocess.run([CH,"--headless=new","--disable-gpu","--hide-scrollbars","--window-size=1080,1350",f"--screenshot={png}","file://"+hp],capture_output=True,timeout=60)
        subprocess.run(["sips","-s","format","jpeg","-s","formatOptions","92",png,"--out",f"{out}/slide{i}.jpg"],capture_output=True)
    print(name,n)
