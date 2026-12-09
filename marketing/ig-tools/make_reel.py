import sys,subprocess
d=sys.argv[1]; n=int(sys.argv[2]); out=sys.argv[3]
args=[]
for i in range(1,n+1): args+=["-loop","1","-t","3","-i",f"{d}/slide{i}.jpg"]
fc=[f"[{i}]scale=1080:1350,pad=1080:1920:0:285:color=0x0A2540,setsar=1,format=yuv420p[v{i}]" for i in range(n)]
prev="v0"; off=2.5
for i in range(1,n):
    fc.append(f"[{prev}][v{i}]xfade=transition=slideleft:duration=0.5:offset={off}[x{i}]"); prev=f"x{i}"; off+=2.5
cmd=["ffmpeg","-loglevel","error","-y"]+args+["-f","lavfi","-i","anullsrc=r=44100:cl=stereo","-filter_complex",";".join(fc),"-map",f"[{prev}]","-map",f"{n}:a","-shortest","-c:v","libx264","-preset","medium","-crf","20","-r","30","-c:a","aac","-movflags","+faststart",out]
subprocess.run(cmd,check=True)
