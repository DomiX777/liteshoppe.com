# Doodle-mascot version of the "two restaurants" script (test: first line only).
import json, re, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
from build_pro5 import load, envn, SRX
src = open('build_pos2.py').read()
exec(src[src.index('def speech_spans'):src.index('scenes, t0, auds')])
LINES = [
 ('e01', 'vo6/e01.mp3', 'واش عندك ريسطو، قهوة ولا سناك… وكتلقى صعوبة فتنظيم الخدمة اليومية؟'),
 ('e02', 'vo6/e02.mp3', 'الكوموندات، الكيصة، شكون خلّص، الستوك، وتنظيم الخدمة ديال الفريق…'),
 ('e03', 'vo6/e03.mp3', 'كلشي مجموع، وكيقدر يولي معقّد ومشتّت!'),
 ('e04', 'vo6/e04.mp3', 'هنا كاتجي كوبراكس!'),
 ('e05', 'vo6/e05.mp3', 'طوّرنا ليك واحد السيستيم ديال POS ذكي، كيعاونك تسيّر الريسطو ديالك بطريقة ساهلة.'),
 ('e06', 'vo6/e06.mp3', 'من خلال هاد السيستيم، الكوموند كتمشي ديريكت من الكاشير للكوزينة، وتقدر تتبع المداخيل والمصاريف ديالك.'),
 ('e07', 'vo6/e07.mp3', 'تراقب الستوك، تعرف جميع العمليات، وتنظم الخدمة ديال الفريق ديالك من بلاصة وحدة.'),
 ('e08', 'vo6/e08.mp3', 'يعني عوض ما تضيّع الوقت فالأوراق والحسابات المتفرّقة…'),
 ('e09', 'vo6/e09.mp3', 'كلشي غادي يكون واضح، منظّم، وتحت المراقبة… حتى من التيليفون.'),
 ('e10', 'vo6/e10.mp3', 'الهدف ديالنا هو نعطيوك رؤية واضحة على الريسطو ديالك، نسهّلو عليك التسيير اليومي، ونخلّيوك تركّز على تطوير البيزنس ديالك.'),
 ('e11', 'vo6/e11.mp3', 'كوبراكس POS… الحل الذكي، للريسطو الذكي.'),
]
scenes, t0, auds = [], 0.0, []
for k, f, txt in LINES:
    x = load(f); lead, tail = (.15 if k == 'e01' else .2), (1.8 if k == 'e11' else (.5 if k == 'e04' else .3)); d = lead + len(x) / SRX + tail
    scenes.append({'id': k, 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead, 'caps': align(txt, x, lead), 'env': [round(float(v), 3) for v in envn(x)]})
    auds.append((t0 + lead, x)); t0 += d
TOTAL = round(t0, 3)
open('ins_pose.js', 'w').write('window.SCN=' + json.dumps(scenes, ensure_ascii=False) + f';\nwindow.TOTALE={TOTAL};\n')
N = int(TOTAL * SRX) + SRX; vo = np.zeros(N)
for at, x in auds: i = int(at * SRX); vo[i:i + len(x)] += x
w = wave.open('vo_pose.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
WALL = {}
for sc in scenes:
    WALL[sc['id']] = {}
    for c in sc['caps']:
        for wd, t in c[0]: WALL[sc['id']].setdefault(wd, round(t - sc['lead'], 2))
json.dump(WALL, open('pose_words.json', 'w'), ensure_ascii=False)
tr = Track(TOTAL)
for sc in scenes[1:]: tr.add(whoosh(.4, 4), sc['start'] - .15, .25)
for sc in scenes:
    for c in sc['caps']: tr.add(pop(760), sc['start'] + c[0][0][1], .07)
tr.save('sfx_pose.wav')
print('total', TOTAL)
for k, v in WALL.items(): print(k, v)
