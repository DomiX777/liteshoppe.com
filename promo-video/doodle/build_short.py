# Short, punchy cut of Koprax POS v5: best moments, sped up, zoom-punch + whoosh on every cut.
import subprocess, sys, numpy as np
sys.path.insert(0, '.')
from sfxlib import *

SEG = [(0.0, 5.95), (8.7, 11.9), (12.0, 19.0), (20.85, 29.6), (47.75, 56.8), (68.4, 74.6), (78.05, 85.5), (109.0, 119.03)]
SPD = 1.12
OUT = '../out/Koprax_POS_short.mp4'
run = lambda c: subprocess.run(c, check=True)

# 1) cut + punch each video segment, cut matching VO and SFX
parts_v, fl = [], []
for i, (a, b) in enumerate(SEG):
    pv = f'short_v{i}.mp4'
    punch = '' if i == 0 else "scale=w='trunc(1080*(1+0.09*max(0,1-t/0.28))/2)*2':h=-2:eval=frame,crop=1080:1920,"
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', 'pro5_silent.mp4',
         '-vf', f"{punch}setpts=(PTS-STARTPTS)/{SPD},fps=30", '-an', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', pv])
    parts_v.append(pv)
open('short_list.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts_v))
run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'short_list.txt', '-c', 'copy', 'short_silent.mp4'])

def cutaudio(src, dst):
    f = ';'.join(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b - a - 0.04}:d=0.04[s{i}]" for i, (a, b) in enumerate(SEG))
    f += ';' + ''.join(f'[s{i}]' for i in range(len(SEG))) + f'concat=n={len(SEG)}:v=0:a=1,atempo={SPD}[o]'
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-filter_complex', f, '-map', '[o]', '-ar', '44100', '-ac', '1', dst])
cutaudio('vo_pro5.wav', 'short_vo.wav')
cutaudio('sfx_pro5.wav', 'short_sfx_base.wav')

# 2) transition hits on each cut
D = sum(b - a for a, b in SEG) / SPD
tr = Track(D + 1); t = 0
for i, (a, b) in enumerate(SEG):
    if i: tr.add(whoosh(.35, 30 + i), t - .17, .45); tr.add(pop(480), t + .02, .25)
    t += (b - a) / SPD
tr.add(sparkle(), D - 8.5, .3)
tr.save('short_hits.wav')

# 3) music bed: energetic loop, fade out
run(['ffmpeg', '-loglevel', 'error', '-y', '-i', '../music/take4.mp3', '-filter_complex',
     f"[0:a]atrim=4:40,asetpts=PTS-STARTPTS[a];[0:a]atrim=4:40,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=1.5,atrim=0:{D},afade=t=in:d=0.3,afade=t=out:st={D - 2}:d=2[m]",
     '-map', '[m]', '-ar', '44100', 'short_music.wav'])

# 4) mix
run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'short_silent.mp4', '-i', 'short_vo.wav', '-i', 'short_music.wav', '-i', 'short_sfx_base.wav', '-i', 'short_hits.wav',
     '-filter_complex', "[1:a]volume=1.6,asplit=2[vo][sc];[2:a]volume=0.34[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=300[md];[3:a]volume=0.6[fx];[4:a]volume=0.9[hx];[vo][md][fx][hx]amix=inputs=4:duration=first:normalize=0,alimiter=limit=0.95[a]",
     '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT])
print('ok', round(D, 2))
