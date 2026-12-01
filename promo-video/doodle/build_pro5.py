# Build data + audio for pro5 (Koprax POS v5): waiter-first VO fix + 4 voiced feature inserts.
import json, subprocess, numpy as np, wave, sys
sys.path.insert(0, '.')
from sfxlib import *

SRX = 44100
def load(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SRX), '-'], capture_output=True).stdout
    return np.frombuffer(raw, '<i2').astype(float) / 32767
def env30(x):
    n = int(len(x) / SRX * 30); hop = SRX / 30
    return np.array([np.sqrt(np.mean(x[int(i * hop):int((i + 1) * hop)] ** 2) + 1e-12) for i in range(n)])

base = load('audio/ros_vo_cobrax.wav')
BASE_NORM = np.percentile(env30(base), 99.5)
def envn(x): return np.clip(env30(x) / BASE_NORM, 0, 1)

# ---------- timing map ----------
A, B, TB = 20.8, 28.5, 46.5          # cut base audio at A, resume at B; insert block at base TB
L1_PRE, L1_POST = .25, .25
l1 = load('vo2/l1b.mp3')
L1 = L1_PRE + len(l1) / SRX + L1_POST
O1 = A; O2 = O1 + L1; O3 = O2 + (TB - B)
INS_SPEC = [  # id, file, lead, tail
    ('lang', 'vo2/l2b.mp3', .3, .3), ('google', 'vo2/l4a.mp3', .2, .3), ('loyal', 'vo2/l6a.mp3', .2, .3),
    ('custom', 'vo2/l3a.mp3', .2, .3), ('feat', 'vo2/l5b.mp3', .2, .45)]
# phrases: (start, end, text) in audio time
PH = {
 'l1': [(0, 1.98, 'والطلب كيوصل الأول للسرباي،'), (2.25, 3.65, 'كيقبلو بكليكة وحدة،'), (4.07, 4.6, 'ومن بعد'),
        (4.81, 6.31, 'كيدوز ديريكت للكوزينة،'), (6.66, 7.31, 'بلا غلط'), (7.57, 8.4, 'وبلا تخربيق.')],
 'lang': [(0, 1.14, 'والمينيو ديالك'), (1.29, 2.72, 'كيتقرا بجميع اللغات:'), (3.0, 3.67, 'العربية،'), (3.87, 4.7, 'الفرنسية،'),
          (4.83, 6.9, 'الإنجليزية، الإسبانية،'), (7.05, 8.64, 'وبزاف ديال اللغات خرين.'), (9.05, 10.6, 'السايح ولا الأجنبي'),
          (10.77, 11.61, 'كيفهم كلشي،'), (11.89, 13.27, 'كيطلب بلا غلط،'), (13.55, 14.89, 'وكيرجع عندك عاوتاني.')],
 'google': [(0, 1.6, 'ومن بعد كل كوموند،'), (1.6, 3.3, 'الزبون يقدر يخلي تقييم'), (3.3, 4.35, 'فـ Google بكليكة وحدة.'),
            (4.91, 6.3, 'وكل تقييم زوين كيطلع'), (6.3, 8.31, 'المطعم ديالك فـ Google Maps،'), (8.45, 9.97, 'وكيجيب ليك كليان جداد'), (10.09, 10.84, 'كل نهار.')],
 'loyal': [(0, 2.98, 'وإلا بغيتي، كاين حتى نظام نقاط الوفاء:'), (3.36, 5.3, 'كل كوموند كتجمع للكليان نقاط،'), (5.3, 7.24, 'كيبدلهم بهدية ولا بتخفيض،'),
            (7.39, 10.32, 'وهكا كيبقى يرجع عندك ديما.'), (10.79, 11.95, 'ونتا اللي كتختار:'), (12.27, 12.85, 'تشعلو'), (13.06, 13.65, 'ولا تطفيه،'), (14.01, 14.88, 'بكليكة وحدة.')],
 'custom': [(0, 1.02, 'والسيستيم'), (1.14, 2.64, 'كنصاوبوه ليك على قدك:'), (3.0, 4.1, 'بالألوان ديالك،'), (4.27, 5.5, 'باللوغو ديالك،'),
            (5.5, 7.52, 'وأي حاجة بغيتيها فالمطعم ديالك،'), (7.83, 9.4, 'كنزيدوها ليك خصيصا.')],
 'feat': [(0, .73, 'وزيد عليها:'), (.88, 2.92, 'كيحسب ليك الستوك بالذكاء الاصطناعي،'),
          (3.34, 4.83, 'كيحميك من السرقة'), (5.01, 6.46, 'بالكود والتقارير ديال الكاش،'), (6.78, 8.56, 'وكيتثبت فالسيرفر ديالك نتا.')],
}
def capsFrom(phrases, off, scale=1.0, base0=0.0, maxw=4):
    """phrases in audio time -> caps entries [[ [w,t],...], start, end ] in target time = base0 + (off+ta)*scale"""
    out = []
    for a, b, txt in phrases:
        ws = txt.split(); chunks = [ws[i:i + maxw] for i in range(0, len(ws), maxw)]
        if len(chunks) > 1 and len(chunks[-1]) == 1: last = chunks.pop(); chunks[-1] += last
        tot = sum(len(w) + 1 for w in ws); acc = 0
        for ch in chunks:
            ent = []
            for w in ch:
                ent.append([w, round(base0 + (off + a + (b - a) * acc / tot) * scale, 3)]); acc += len(w) + 1
            out.append([ent, ent[0][1] - .12 * scale, None])
    for i, c in enumerate(out):
        c[2] = round(out[i + 1][1] if i + 1 < len(out) else base0 + (off + phrases[-1][1] + .35) * scale, 3)
        c[1] = round(c[1], 3)
    return out

# ---------- base timeline with replaced region ----------
tl = json.load(open('timeline_cobrax_pos.json'))
caps = [c for c in tl['caps'] if c[2] <= A + .2 or c[1] >= B - .05]
for c in caps:
    if A - 1 < c[2] <= A + .2: c[2] = A + .15
k = (B - A) / L1
newc = capsFrom(PH['l1'], L1_PRE, k, A)
newc[-1][2] = B + .05
caps = sorted(caps + newc, key=lambda c: c[1])
env = list(tl['env'])
e1 = envn(l1)
for f in range(int(A * 30), int(B * 30)):
    ta = (f / 30 - A) / k - L1_PRE; i = int(ta * 30)
    env[f] = round(float(e1[i]), 3) if 0 <= i < len(e1) else 0.0
json.dump({'caps': caps, 'env': env, 'dur': tl['dur']}, open('timeline_pro5.json', 'w'), ensure_ascii=False)

# ---------- inserts ----------
ins, t0, auds = [], O3, []
for iid, f, lead, tail in INS_SPEC:
    x = load(f)
    if iid == 'feat':  # drop "كيخدم حتى بلا أنترنيت" (0.80-3.00 s)
        a_, b_, fd = int(.80 * SRX), int(3.0 * SRX), int(.03 * SRX)
        tailx = x[b_:].copy(); tailx[:fd] *= np.linspace(0, 1, fd)
        headx = x[:a_].copy(); headx[-fd:] *= np.linspace(1, 0, fd)
        x = np.concatenate([headx, tailx])
    d = lead + len(x) / SRX + tail
    ins.append({'id': iid, 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead,
                'caps': capsFrom(PH[iid], lead), 'env': [round(float(v), 3) for v in envn(x)]})
    auds.append((t0 + lead, x)); t0 += d
O4 = t0; TOTAL = O4 + (tl['dur'] - TB)
MAP = {'A': A, 'B': B, 'TB': TB, 'O1': O1, 'O2': O2, 'O3': O3, 'O4': O4, 'L1': L1, 'TOTAL': round(TOTAL, 3)}
open('ins_pro5.js', 'w').write('window.MAP5=' + json.dumps(MAP) + ';\nwindow.INS5=' + json.dumps(ins, ensure_ascii=False) + ';\n')
print(json.dumps(MAP))

# ---------- VO ----------
N = int(TOTAL * SRX) + SRX
vo = np.zeros(N)
def put(arr, at, src_a=None, src_b=None):
    seg = arr if src_a is None else arr[int(src_a * SRX):int(src_b * SRX)]
    i = int(at * SRX); vo[i:i + len(seg)] += seg[:N - i]
put(base, 0, 0, A)
put(l1, O1 + L1_PRE)
put(base, O2, B, TB)
for at, x in auds: put(x, at)
put(base, O4, TB, len(base) / SRX)
w = wave.open('vo_pro5.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX)
w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes()); w.close()

# ---------- SFX: remap base sfx (pro3) + new hits ----------
sx = load('sfx_pro3.wav'); tr = Track(TOTAL + 1)
def putfx(at, a, b, stretch=1.0):
    seg = sx[int(a * SRX):int(b * SRX)]
    if stretch != 1.0:
        idx = np.clip((np.arange(int(len(seg) * stretch)) / stretch).astype(int), 0, len(seg) - 1); seg = seg[idx]
    i = int(at * SRX); j = min(tr.n, i + len(seg)); tr.out[i:j] += seg[:j - i]
putfx(0, 0, A); putfx(O1, A, B, L1 / (B - A)); putfx(O2, B, TB); putfx(O4, TB, tl['dur'])
HITS = {
 'lang': [(0, 'whoosh'), (.15, 'pop'), (3.3, 'pop'), (4.2, 'pop'), (5.2, 'pop'), (6.3, 'pop'), (7.4, 'sparkle'), (9.3, 'pop'), (11.0, 'ding'), (12.2, 'pop'), (13.9, 'sparkle')],
 'google': [(0, 'whoosh'), (.2, 'pop'), (2.3, 'pop'), (2.6, 'pop'), (2.9, 'pop'), (3.2, 'pop'), (3.5, 'sparkle'), (4.2, 'ding'), (5.3, 'whoosh'), (6.6, 'kaching'), (8.8, 'pop'), (9.2, 'pop'), (9.6, 'pop')],
 'loyal': [(0, 'whoosh'), (.2, 'pop'), (4.1, 'pop'), (4.5, 'pop'), (4.9, 'pop'), (5.3, 'pop'), (5.8, 'sparkle'), (6.0, 'kaching'), (7.7, 'pop'), (10.9, 'pop'), (11.6, 'pop'), (12.3, 'pop'), (13.0, 'pop')],
 'custom': [(0, 'whoosh'), (.2, 'pop'), (.4, 'pop'), (.6, 'pop'), (3.2, 'boing'), (4.5, 'pop'), (5.9, 'pop'), (6.4, 'pop'), (6.9, 'pop'), (8.1, 'sparkle')],
 'feat': [(0, 'whoosh'), (2.1, 'pop'), (3.1, 'whoosh'), (4.7, 'pop'), (6.65, 'whoosh'), (7.9, 'sparkle')],
}
FX = {'whoosh': (lambda: whoosh(.35, 7), .2), 'pop': (lambda: pop(620), .2), 'sparkle': (sparkle, .25), 'ding': (lambda: ding(1320), .28),
      'kaching': (kaching, .25), 'boing': (boing, .25)}
for it in ins:
    for t, n in HITS[it['id']]:
        fn, g = FX[n]; tr.add(fn(), it['start'] + it['lead'] + t - (.15 if n == 'whoosh' else 0), g)
tr.save('sfx_pro5.wav')
print('ok', round(TOTAL, 2))
