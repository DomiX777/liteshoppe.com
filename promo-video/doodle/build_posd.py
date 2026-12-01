# Doodle-mascot version of the "two restaurants" script (test: first line only).
import json, re, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
from build_pro5 import load, envn, SRX
src = open('build_pos2.py').read()
exec(src[src.index('def speech_spans'):src.index('scenes, t0, auds')])
LINES = [
 ('d1', 'vo5/p1c.mp3', 'جوج ديال الناس حلّو ريسطو فنفس المدينة… المينيو تقريبا كيتشابه، والأثمنة تقريبا بحال بحال… ولكن دارو جوج ديال القرارات مختلفين بزاف.'),
 ('d2', 'vo5/p2.mp3', 'الأول بغا يجيب الناس كاملين: الطلبة، الخدّامة، العائلات… أي واحد جيعان. والميساج ديالو بسيط: الماكلة ديالنا بنينة.'),
 ('d3', 'vo5/p3.mp3', 'التاني ركّز على حاجة وحدة: يخدم مزيان… باش الكليان ما يتسناش، والكوموند ما تغلطش.'),
 ('d4', 'vo5/p4b.mp3', 'إذن بلاصة ما يقول غير الماكلة بنينة، بنى كلشي على التنظيم: الكاشير، الكوزينة، الستوك… وحتى التطبيق اللي كيشوف فيه كلشي من التيليفون.'),
 ('d5', 'vo5/p5.mp3', 'الأول عندو ماكلة الناس يقدرو يبغيوها. التاني عندو سبب واضح باش الكليان يرجع عندو.'),
 ('d6', 'vo5/p6.mp3', 'وهادا هو الفرق. حيت ملي كتخدم بلا نظام، واخا تكون الماكلة بنينة… الكليان كينساك.'),
 ('d7', 'vo5/p7.mp3', 'النجاح ماشي فشحال من كليان جا… هو فشحال من كليان رجع. كتعرف شنو بعتي، شكون خدم، وفين مشات الفلوس.'),
 ('d8', 'vo5/p8b.mp3', 'ما خاصكش تكون أكبر ريسطو… خاصك تكون أحسن واحد منظّم.'),
 ('d9', 'vo5/p9.mp3', 'كتب "POS" فالكومونتير، ونتواصلو معاك.')]
scenes, t0, auds = [], 0.0, []
for k, f, txt in LINES:
    x = load(f); lead, tail = (.15 if k == 'd1' else .25), (1.6 if k == 'd9' else .45); d = lead + len(x) / SRX + tail
    scenes.append({'id': k, 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead, 'caps': align(txt, x, lead), 'env': [round(float(v), 3) for v in envn(x)]})
    auds.append((t0 + lead, x)); t0 += d
TOTAL = round(t0, 3)
open('ins_posd.js', 'w').write('window.SCN=' + json.dumps(scenes, ensure_ascii=False) + f';\nwindow.TOTALD={TOTAL};\n')
N = int(TOTAL * SRX) + SRX; vo = np.zeros(N)
for at, x in auds: i = int(at * SRX); vo[i:i + len(x)] += x
w = wave.open('vo_posd.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
WALL = {}
for sc in scenes:
    WALL[sc['id']] = {}
    for c in sc['caps']:
        for wd, t in c[0]: WALL[sc['id']].setdefault(wd, round(t - sc['lead'], 2))
json.dump(WALL, open('posd_words.json', 'w'), ensure_ascii=False)
tr = Track(TOTAL)
for sc in scenes[1:]: tr.add(whoosh(.4, 4), sc['start'] - .15, .25)
for sc in scenes:
    for c in sc['caps']: tr.add(pop(760), sc['start'] + c[0][0][1], .07)
tr.save('sfx_posd.wav')
print('total', TOTAL)
for k, v in WALL.items(): print(k, v)
