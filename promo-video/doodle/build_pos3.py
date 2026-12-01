# Darija remake (own visuals/sound) of the reference "two businesses" reel, for Koprax POS.
import json, re, sys, wave, subprocess, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
src = open('build_pos2.py').read()
exec(src[src.index('def speech_spans'):src.index('scenes, t0, auds')].replace('len(cur) == 4', 'len(cur) == 9').replace("r'[،,.!?؟…:]$'", "r'[.!?؟…:]$'"))
SRX = 44100
def load(p):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SRX), '-'], capture_output=True).stdout
    return np.frombuffer(raw, '<i2').astype(float) / 32767
TXT = ['جوج ديال الناس حلّو ريسطو… نفس المدينة، نفس المينيو، نفس الميزانية… ولكن دارو جوج ديال القرارات مختلفين بزاف.',
 'الأول بغا يجيب الناس كاملين: الطلبة، الخدّامة، العائلات… أي واحد جيعان. والميساج ديالو بسيط: الماكلة ديالنا بنينة.',
 'التاني ركّز على حاجة وحدة: يخدم مزيان… باش الكليان ما يتسناش، والكوموند ما تغلطش.',
 'إذن بلاصة ما يقول غير الماكلة بنينة، بنى كلشي على التنظيم: الكاشير، الكوزينة، الستوك… وحتى التطبيق اللي كيشوف بيه الفلوس.',
 'الأول عندو ماكلة الناس يقدرو يبغيوها. التاني عندو سبب واضح باش الكليان يرجع عندو.',
 'وهادا هو الفرق. حيت ملي كتخدم بلا نظام، واخا تكون الماكلة بنينة… الكليان كينساك.',
 'النجاح ماشي فشحال من كليان جا… هو فشحال من كليان رجع. كتعرف شنو بعتي، شكون خدم، وفين مشات الفلوس.',
 'ما خاصكش تكون أكبر ريسطو… خاصك تكون الأحسن منظّم.', 'كتب "POS" فالكومونتير، ونتواصلو معاك.']
GAP = [.5, .4, .35, .45, .45, .7, .5, .6, 2.2]
scenes, t0, auds = [], 0.0, []
for i, txt in enumerate(TXT):
    x = load(f'vo5/p{i + 1}.mp3'); lead = .35 if i == 0 else .2; d = lead + len(x) / SRX + GAP[i]
    scenes.append({'id': f'p{i + 1}', 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead, 'caps': align(txt, x, lead)})
    auds.append((t0 + lead, x)); t0 += d
TOTAL = round(t0, 3)
open('ins_pos3.js', 'w').write('window.SCN=' + json.dumps(scenes, ensure_ascii=False) + f';\nwindow.TOTAL3={TOTAL};\n')
N = int(TOTAL * SRX) + SRX
def wr(p, x):
    w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
vo = np.zeros(N)
for at, x in auds: i = int(at * SRX); vo[i:i + len(x)] += x
wr('vo_pos3.wav', vo)
# ambient pad (own composition): slow minor progression, soft sines + sub
t = np.arange(N) / SRX; pad = np.zeros(N)
CH = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]]
L = 6.0
for k in range(int(TOTAL / L) + 1):
    a, b = int(k * L * SRX), min(N, int((k + 1) * L * SRX + 1.5 * SRX)); tt = t[a:b] - k * L
    env = np.minimum(1, tt / 1.8) * np.minimum(1, np.maximum(0, (L + 1.5 - tt) / 1.8))
    for f in CH[k % 4]:
        pad[a:b] += env * (np.sin(2 * np.pi * f * tt) * .5 + np.sin(2 * np.pi * f * 1.003 * tt) * .5 + .15 * np.sin(2 * np.pi * f * 2 * tt)) * .05
    pad[a:b] += env * np.sin(2 * np.pi * CH[k % 4][0] / 2 * tt) * .06
d = int(.32 * SRX); pad[d:] += pad[:-d] * .35  # echo
pad *= np.minimum(1, t / 2) * np.minimum(1, np.maximum(0, (TOTAL - t) / 3))
wr('music_pos3.wav', pad)
tr = Track(TOTAL)
def tick(): x = np.arange(int(SRX * .05)) / SRX; return np.sin(2 * np.pi * 1800 * x) * np.exp(-x * 120) * .5
def boom(): x = np.arange(int(SRX * 1.6)) / SRX; return np.sin(2 * np.pi * (55 + 30 * np.exp(-x * 4)) * x) * np.exp(-x * 2.2)
for s in scenes[1:]: tr.add(whoosh(.6, 5), s['start'] - .3, .1)
for s in scenes:
    for c in s['caps']: tr.add(tick(), s['start'] + c[0][0][1], .06)
tr.add(boom(), scenes[6]['start'], .5); tr.add(sparkle(), scenes[8]['start'] + .3, .15)
tr.save('sfx_pos3.wav')
print('total', TOTAL, [(s['id'], s['start']) for s in scenes])
