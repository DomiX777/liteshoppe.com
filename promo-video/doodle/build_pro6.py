# pro6 = pro5 + 6.5 s ad hook at the start.
import json, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
import build_pro5 as B  # rebuilds pro5 data/audio too (deterministic)
SRX = B.SRX
h = B.load('vo2/h1a.mp3')[:int(6.25 * SRX)]
LEAD, H = .1, round(.1 + 6.15 + .3, 3)
PH = [(0, 1.70, 'إلا عندك ريسطو ولا قهوة…'), (2.07, 3.61, 'راك كتخسر الفلوس كل نهار،'), (3.74, 4.5, 'بلا ما تعرف!'), (4.88, 6.15, 'شوف هاد الفيديو حتى للخر.')]
hook = {'H': H, 'lead': LEAD, 'caps': B.capsFrom(PH, LEAD), 'env': [round(float(v), 3) for v in B.envn(h)]}
open('ins_pro6.js', 'w').write('window.HOOK6=' + json.dumps(hook, ensure_ascii=False) + ';\n')
def rd(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767; w.close(); return x
def wr(p, x):
    w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
vo5, fx5 = rd('vo_pro5.wav'), rd('sfx_pro5.wav')
n = int(H * SRX)
vo = np.zeros(n + len(vo5)); i0 = int(LEAD * SRX); vo[i0:i0 + len(h)] += h; vo[n:] += vo5; wr('vo_pro6.wav', vo)
tr = Track(H + len(fx5) / SRX)
tr.out[n:n + len(fx5)] += fx5[:tr.n - n]
for t, f, g in [(0, lambda: boing(), .35), (.05, lambda: pop(420), .3), (2.1, lambda: whoosh(.35, 3), .3), (2.4, kaching, .3),
                (2.9, lambda: pop(700), .2), (3.2, lambda: pop(760), .2), (3.5, lambda: pop(820), .2), (3.8, lambda: ding(660), .25),
                (4.9, lambda: whoosh(.35, 9), .3), (5.2, sparkle, .3), (H - .15, lambda: whoosh(.4, 11), .4)]:
    tr.add(f(), t, g)
tr.save('sfx_pro6.wav')
TOTAL = round(H + B.TOTAL, 3)
open('ins_pro6.js', 'a').write(f'window.TOTAL6={TOTAL};\n')
print('hook', H, 'total', TOTAL)
