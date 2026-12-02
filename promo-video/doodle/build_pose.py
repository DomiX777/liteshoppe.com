# Doodle-mascot version of the "two restaurants" script (test: first line only).
import json, re, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
from build_pro5 import load, envn, SRX
src = open('build_pos2.py').read()
exec(src[src.index('def speech_spans'):src.index('scenes, t0, auds')])
LINES = [
 ('e01', 'vo6/f01.mp3', 'واش عندك ريسطو، قهوة ولا سناك… وكتلقى صعوبة باش تنظم الخدمة كل نهار؟'),
 ('e02', 'vo6/f02.mp3', 'الكوموندات، الكيصة، شكون خلّص وشكون لا، الستوك، والخدّامة ديالك…'),
 ('e03', 'vo6/f03.mp3', 'كلشي مخلّط… والراس كيدور ليك!'),
 ('g1', 'vo6/g1.mp3', 'وفاللخر… نتا هو الكاشير، ونتا هو السرور، ونتا هو الطبّاخ!'),
 ('e04', 'vo6/f04.mp3', 'هنا كاتجي كوبراكس!'),
 ('e05', 'vo6/f05b.mp3', 'صاوبنا ليك واحد السيستيم ديال الكيصة، ساهل بزاف فالخدمة، كيعاونك تسيّر الريسطو ديالك بلا صداع.'),
 ('e06', 'vo6/f06.mp3', 'بهاد السيستيم، الكوموند كتمشي نيشان من الكاشير للكوزينة، وكتعرف شحال دخل ليك وشحال خرج.'),
 ('e07', 'vo6/f07.mp3', 'كتشوف الستوك ديالك، كتعرف كل حاجة داوزات فالريسطو، وكتنظم الخدّامة ديالك من بلاصة وحدة.'),
 ('e08', 'vo6/f08.mp3', 'يعني بلاصة ما تضيّع الوقت مع الورق والحسابات المخلّطة…'),
 ('e09', 'vo6/f09.mp3', 'كلشي غادي يكون باين، مرتّب، وتحت عينيك… حتى من التيليفون.'),
 ('g2', 'vo6/g2.mp3', 'يعني تقدر تكون فالبحر، كتشرب العصير ديالك بالهنا… والريسطو خدّام!'),
 ('e10', 'vo6/f10.mp3', 'حنا بغيناك تشوف الريسطو ديالك مزيان، نسهّلو عليك الخدمة ديال كل نهار، وتبقى مركّز غير على كيفاش تكبّر البيزنس ديالك.'),
 ('e11', 'vo6/f11.mp3', 'كوبراكس… السيستيم اللي كيخدم بلاصتك.'),
]
scenes, t0, auds = [], 0.0, []
for k, f, txt in LINES:
    x = load(f); lead, tail = (.15 if k == 'e01' else .2), (1.8 if k == 'e11' else (.5 if k == 'e04' else (1.0 if k == 'g1' else (.6 if k == 'g2' else .3)))); d = lead + len(x) / SRX + tail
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
