# Koprax POS (regular POS + waiter tablet, no QR) - data + audio.
import json, re, subprocess, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
from build_pro5 import load, envn, SRX  # noqa (re-runs pro5 build, harmless)
TXT = {
 's01': 'السرباي كيكتب الكوموند فالورقة… والشاف كيقراها بحال شي خريطة ديال الكنز! طاجين ولّى طاكوس، والقهوة نص نص ولات عصير ليمون.',
 's02': 'وفالليل كتحسب الكيصة… ناقصة ميتين درهم! شكون خداهم؟ حتى واحد ما عرف… غير المش.',
 's03': 'صافي، باراكا من التخربيق! هادا هو كوبراكس POS.',
 's04': 'الكاشير كيدخّل الكوموند فالشاشة ديالو… وفنفس الثانية كتطلع فالكوزينة. لا ورقة، لا خط خايب، لا غلط.',
 's04b': 'وإلا بغيتي، حتى السرباي ياخد الكوموند بالطابليت، ديريكت من الطابلة.',
 's05': 'والشاف كيعرف شنو يطيب، وشحال من دقيقة دازت على كل كوموند.',
 's06': 'والكيصة؟ كليكة وحدة: كاش ولا كارط، والفاتورة كتطبع. وحتى إلا بغاو ربعة ديال الصحاب يقسمو الحساب… كيتقسم بوحدو.',
 's07': 'الستوك كينقص بوحدو مع كل كوموند، وكيعلمك قبل ما تسالي ليك الطماطم.',
 's08': 'والتطبيقات ديالك كيخليوك تشوف كلشي من التيليفون: الفلوس منين دخلات، وفين خرجات، دقيقة بدقيقة… واخا تكون فالبحر.',
 's09': 'كل خدّام عندو الكود ديالو، وكل حركة مسجلة… يعني الشفرة ما بقاتش ممكنة، والمش بري.',
 's10': 'وإلا بغيتي، نقاط الوفاء باش الكليان يرجع، وكلشي بالألوان واللوغو ديالك.',
 's11': 'الشاف فرحان، السرباي مرتاح… ونتا؟ غير خلّي الجو.',
 's12': 'كوبراكس POS… السيستيم اللي كيخدم بلاصتك. راسلنا دابا!',
}
def speech_spans(x):
    e = np.array([np.sqrt(np.mean(x[i:i + 441] ** 2)) for i in range(0, len(x) - 441, 441)])  # 10 ms
    on = e > 10 ** (-35 / 20); spans = []; s = None
    for i, v in enumerate(on):
        if v and s is None: s = i
        if not v and s is not None:
            if spans and (i - spans[-1][1]) < 0 and False: pass
            spans.append([s, i]); s = None
    if s is not None: spans.append([s, len(on)])
    m = []  # merge gaps < 120 ms
    for a, b in spans:
        if m and a - m[-1][1] < 12: m[-1][1] = b
        else: m.append([a, b])
    return [(a / 100, b / 100) for a, b in m if b - a > 4]
def align(text, x, off):
    ws = text.split(); spans = speech_spans(x); tot = sum(b - a for a, b in spans)
    W = [len(w) + 1 for w in ws]; cum = np.cumsum([0] + W[:-1]) / sum(W)
    def at(fr):
        t = fr * tot
        for a, b in spans:
            if t <= b - a: return a + t
            t -= b - a
        return spans[-1][1]
    times = [at(c) for c in cum]
    # chunks: break at punctuation, max 4 words
    caps, cur = [], []
    for w, t in zip(ws, times):
        cur.append([w, round(off + t, 3)])
        if re.search(r'[،,.!?؟…:]$', w) or len(cur) == 4: caps.append(cur); cur = []
    if cur: caps.append(cur)
    out = []
    for i, c in enumerate(caps):
        s = c[0][1] - .12; e = caps[i + 1][0][1] - .12 if i + 1 < len(caps) else off + spans[-1][1] + .4
        out.append([c, round(s, 3), round(e, 3)])
    return out
FILES = {'s02': 'n02a', 's03': 'n03', 's04': 'n04', 's04b': 'n04b', 's08': 'n08', 's09': 'n09', 's12': 'n12'}
scenes, t0, auds = [], 0.0, []
for k in sorted(TXT):
    x = load('vo3/' + FILES.get(k, k) + '.mp3'); lead, tail = (.25 if k != 's01' else .1), .3
    d = lead + len(x) / SRX + tail
    scenes.append({'id': k, 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead, 'caps': align(TXT[k], x, lead), 'env': [round(float(v), 3) for v in envn(x)]})
    auds.append((t0 + lead, x)); t0 += d
TOTAL = round(t0 + .6, 3)
open('ins_pos2.js', 'w').write('window.SCN=' + json.dumps(scenes, ensure_ascii=False) + f';\nwindow.TOTALP={TOTAL};\n')
N = int(TOTAL * SRX) + SRX; vo = np.zeros(N)
for at, x in auds: i = int(at * SRX); vo[i:i + len(x)] += x
w = wave.open('vo_pos2.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
HITS = {'s01': [(0, 'boing'), (2.6, 'pop'), (5.6, 'boing'), (7.2, 'pop')], 's02': [(0, 'whoosh'), (1.0, 'kaching'), (3.4, 'pop'), (5.6, 'boing')],
        's03': [(0, 'whoosh'), (.3, 'pop'), (2.2, 'sparkle'), (2.4, 'kaching')], 's04': [(0, 'whoosh'), (.6, 'type'), (2.2, 'ding'), (3.0, 'whoosh'), (3.3, 'ding'), (6.2, 'pop'), (7.1, 'pop'), (8.0, 'pop')], 's04b': [(0, 'whoosh'), (1.2, 'type'), (3.4, 'ding')],
        's05': [(0, 'whoosh'), (.4, 'pop'), (1.9, 'ding')], 's06': [(0, 'whoosh'), (1.2, 'pop'), (1.9, 'pop'), (2.8, 'type'), (3.3, 'kaching'), (5.3, 'pop'), (5.5, 'pop'), (5.7, 'pop'), (5.9, 'pop')],
        's07': [(0, 'whoosh'), (3.5, 'ding')], 's08': [(0, 'whoosh'), (3.6, 'kaching'), (5.0, 'pop'), (7.6, 'sparkle')], 's09': [(0, 'whoosh'), (.4, 'type'), (2.2, 'pop'), (7.1, 'sparkle')],
        's10': [(0, 'whoosh'), (1.0, 'pop'), (1.4, 'pop'), (3.9, 'sparkle')], 's11': [(0, 'whoosh'), (.3, 'pop'), (1.4, 'pop'), (3.0, 'sparkle')], 's12': [(0, 'whoosh'), (.3, 'kaching'), (4.8, 'ding')]}
FX = {'whoosh': (lambda: whoosh(.35, 7), .25), 'pop': (lambda: pop(620), .22), 'sparkle': (sparkle, .25), 'ding': (lambda: ding(1320), .25), 'kaching': (kaching, .25), 'boing': (boing, .3), 'type': (lambda: typing(.6), .35)}
tr = Track(TOTAL)
for sc in scenes:
    for t, n in HITS[sc['id']]:
        fn, g = FX[n]; tr.add(fn(), sc['start'] + sc['lead'] + t - (.15 if n == 'whoosh' else 0), g)
tr.save('sfx_pos2.wav')
print('total', TOTAL, [(s['id'], s['start']) for s in scenes])
