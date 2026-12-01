# Doodle-mascot version of the "two restaurants" script (test: first line only).
import json, re, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
from build_pro5 import load, envn, SRX
src = open('build_pos2.py').read()
exec(src[src.index('def speech_spans'):src.index('scenes, t0, auds')])
LINES = [('d1', 'vo5/p1b.mp3', 'جوج ديال الناس حلّو ريسطو… فنفس المدينة، بمينيو كيتشابه، وميزانية قريبة… ولكن دارو جوج ديال القرارات مختلفين بزاف.')]
scenes, t0, auds = [], 0.0, []
for k, f, txt in LINES:
    x = load(f); lead, tail = .15, .5; d = lead + len(x) / SRX + tail
    scenes.append({'id': k, 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead, 'caps': align(txt, x, lead), 'env': [round(float(v), 3) for v in envn(x)]})
    auds.append((t0 + lead, x)); t0 += d
TOTAL = round(t0, 3)
open('ins_posd.js', 'w').write('window.SCN=' + json.dumps(scenes, ensure_ascii=False) + f';\nwindow.TOTALD={TOTAL};\n')
N = int(TOTAL * SRX) + SRX; vo = np.zeros(N)
for at, x in auds: i = int(at * SRX); vo[i:i + len(x)] += x
w = wave.open('vo_posd.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
s = scenes[0]; W = {}
for c in s['caps']:
    for wd, t in c[0]: W.setdefault(wd, t)
tr = Track(TOTAL)
tr.add(whoosh(.35, 4), .0, .25); tr.add(pop(520), .25, .22); tr.add(pop(600), .55, .22)
for wd in ('المدينة،', 'كيتشابه،', 'قريبة…'): tr.add(pop(700), W.get(wd, 3), .22)
tr.add(whoosh(.4, 9), W.get('ولكن', 7.2) - .1, .3); tr.add(boing(), W.get('مختلفين', 9) - .05, .3)
tr.save('sfx_posd.wav')
print('total', TOTAL, {k: W[k] for k in W})
