# Doodle-mascot version of the "two restaurants" script (test: first line only).
import json, re, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
from build_pro5 import load, envn, SRX
src = open('build_pos2.py').read()
exec(src[src.index('def speech_spans'):src.index('scenes, t0, auds')])
LINES = [
 ('s01', 'vo7/s01.mp3', 'السي محمد، القهوة ديالك عامرة كل نهار…', 'me'),
 ('s02', 'vo7/s02.mp3', 'ولكن فالليل، ملي كتحسب الكيصة…', 'me'),
 ('s03', 'vo7/s03.mp3', 'علاش ديما ناقصة؟!', 'owner'),
 ('s04', 'vo7/s04.mp3', 'الكوموندات فالورق، السرور نسا طابلة ربعة… والستوك؟ حتى واحد ما عارف!', 'me'),
 ('s05', 'vo7/s05.mp3', 'وشكون نتا؟ جاي تبيع ليا شي حاجة؟', 'owner'),
 ('s06', 'vo7/s06.mp3', 'لا… أنا جيت نخلّي الكيصة ديالك تحسب بوحدها! كوبراكس.', 'me'),
 ('s07', 'vo7/s07.mp3', 'الكوموند كتمشي من الكاشير ديريكت للكوزينة، وكل درهم كيتسجّل.', 'me'),
 ('s08', 'vo7/s08.mp3', 'ها هو! شدّيتك!', 'owner'),
 ('s09', 'vo7/s09.mp3', 'وفالتطبيق كتشوف كلشي: المبيعات، الستوك، والخدّامة… حتى وانت فالدار.', 'me'),
 ('s10', 'vo7/s10.mp3', 'كوبراكس بي أو إس… الريسطو ديالك تحت عينيك.', 'me'),
]
scenes, t0, auds = [], 0.0, []
for k, f, txt, spk in LINES:
    x = load(f); lead, tail = (.3 if k == 's01' else .15), {'s02': .6, 's03': .7, 's05': .4, 's06': .6, 's08': 1.6, 's10': 2.4}.get(k, .3); d = lead + len(x) / SRX + tail
    scenes.append({'id': k, 'spk': spk, 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead, 'caps': align(txt, x, lead), 'env': [round(float(v), 3) for v in envn(x)]})
    auds.append((t0 + lead, x)); t0 += d
TOTAL = round(t0, 3)
open('ins_skit.js', 'w').write('window.SCN=' + json.dumps(scenes, ensure_ascii=False) + f';\nwindow.TOTALE={TOTAL};\n')
N = int(TOTAL * SRX) + SRX; vo = np.zeros(N)
for at, x in auds: i = int(at * SRX); vo[i:i + len(x)] += x
w = wave.open('vo_skit.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
WALL = {}
for sc in scenes:
    WALL[sc['id']] = {}
    for c in sc['caps']:
        for wd, t in c[0]: WALL[sc['id']].setdefault(wd, round(t - sc['lead'], 2))
json.dump(WALL, open('skit_words.json', 'w'), ensure_ascii=False)
tr = Track(TOTAL)
for sc in scenes[1:]: tr.add(whoosh(.4, 4), sc['start'] - .15, .25)
for sc in scenes:
    for c in sc['caps']: tr.add(pop(760), sc['start'] + c[0][0][1], .07)
ST = {sc['id']: sc['start'] + sc['lead'] for sc in scenes}
W2 = lambda i, wd: ST[i] + WALL[i].get(wd, 0)
tr.add(ding(990), ST['s03'] - .1, .3)
tr.add(kaching(), W2('s06', 'تحسب') + .1, .35); tr.add(sparkle(), W2('s06', 'كوبراكس.'), .35)
tr.add(whoosh(.35, 7), W2('s07', 'الكاشير') - .1, .35); tr.add(ding(1320), W2('s07', 'الكاشير') + 1.1, .35)
for j in range(3): tr.add(kaching(), W2('s07', 'وكل') + j * .3, .18)
tr.add(ding(1500), ST['s08'] - .1, .35); tr.add(boing(), W2('s08', 'شدّيتك!') - .05, .45); tr.add(pop(300), W2('s08', 'شدّيتك!') - .05, .5)
for j in range(3): tr.add(pop(900 + j * 150), W2('s09', ['المبيعات،', 'الستوك،', 'والخدّامة…'][j]), .25)
tr.add(sparkle(), ST['s10'], .35)
tr.save('sfx_skit.wav')
print('total', TOTAL)
for k, v in WALL.items(): print(k, v)
