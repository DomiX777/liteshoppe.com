"""Naqiva EP02 – "3 أغلاط فالدوش": voice track, timeline.js, prepared images."""
import json, wave, re, subprocess
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance

SR, FPS = 44100, 30
HERE = __file__.rsplit('/', 1)[0]
A = f'{HERE}/audio'

def sh(*a): subprocess.run(a, check=True)

sh('ffmpeg', '-y', '-loglevel', 'error', '-i', f'{A}/narr_raw.mp3', '-ac', '1', '-ar', str(SR), f'{A}/narr.wav')
# grandmother: slightly lower & slower = older voice
sh('ffmpeg', '-y', '-loglevel', 'error', '-i', f'{A}/gma_raw.mp3', '-ac', '1',
   '-af', f'asetrate={SR}*0.94,aresample={SR},atempo=1.0', f'{A}/gma.wav')

def read(p):
    with wave.open(p) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

narr, gma = read(f'{A}/narr.wav'), read(f'{A}/gma.wav')
NW = [w for w in json.load(open(f'{A}/narr_words.json'))['words'] if not w['text'].startswith('[')]
GW = [w for w in json.load(open(f'{A}/gma_words.json'))['words'] if not w['text'].startswith('[') and not re.match(r'^[a-z]', w['text'])]
GW = [w for w in GW if w['text'] not in ('like', 'a', 'wise', 'grandmother]')]
# gma audio was slowed by 1/0.94 → stretch its word times
GW = [dict(w, start=w['start'] / 0.94, end=w['end'] / 0.94) for w in GW]

def quiet(sig, a, b):
    hop = int(0.01 * SR); best, bt = 1e9, (a + b) / 2
    for i in range(int(a * SR), max(int(a * SR) + 1, int(b * SR) - hop), hop):
        e = float(np.mean(sig[i:i + hop] ** 2))
        if e < best: best, bt = e, i / SR
    return bt

# narration segments: split before these words (index of first word of each new segment)
def idx(txt, after=0):
    for i, w in enumerate(NW):
        if i >= after and w['text'].startswith(txt): return i
    raise KeyError(txt)
cuts = [0, idx('حتى'), idx('الغلطة'), idx('الغلطة', idx('الغلطة') + 1), idx('الغلطة', idx('الثالثة:') - 1), idx('ريم', 5), idx('وانتي')]
names = ['A', 'B', 'C', 'D', 'E', 'F', 'H']
segs = {}
for k, (i0, i1) in enumerate(zip(cuts, cuts[1:] + [len(NW)])):
    ws = NW[i0:i1]
    s = 0.0 if i0 == 0 else quiet(narr, NW[i0 - 1]['end'] - 0.05, ws[0]['start'] + 0.02)
    e = quiet(narr, ws[-1]['end'] - 0.05, NW[i1]['start'] + 0.02) if i1 < len(NW) else min(len(narr) / SR, ws[-1]['end'] + 0.45)
    segs[names[k]] = ('N', s, e, ws)
segs['G'] = ('G', 0.0, min(len(gma) / SR, GW[-1]['end'] + 0.4), GW)

ORDER = [('A', 0.3), ('B', None), ('G', None), ('C', None), ('D', None), ('E', None), ('F', None), ('H', None)]
GAP = {'B': 0.15, 'G': 0.35, 'C': 0.45, 'D': 0.2, 'E': 0.2, 'F': 0.35, 'H': 0.35}
lines, t = [], 0
for name, T in ORDER:
    spk, s, e, ws = segs[name]
    T = T if T is not None else t + GAP[name]
    lines.append({'id': name, 'spk': spk, 't0': round(T, 3), 't1': round(T + e - s, 3), 's': s, 'e': e,
                  'words': [{'w': w['text'], 's': round(T + w['start'] - s, 3), 'e': round(T + w['end'] - s, 3)} for w in ws]})
    t = T + e - s
END0 = t + 0.4
TOTAL = round(END0 + 2.6, 2)
N = int(TOTAL * SR)
voice = np.zeros(N, np.float32)
src = {'N': narr, 'G': gma}
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))
gscale = rms(narr) / rms(gma)
for L in lines:
    a = src[L['spk']][int(L['s'] * SR):int(L['e'] * SR)].copy() * (gscale if L['spk'] == 'G' else 1)
    f, g = int(0.008 * SR), int(0.05 * SR)
    a[:f] *= np.linspace(0, 1, f); a[-g:] *= np.linspace(1, 0, g)
    i0 = int(L['t0'] * SR); voice[i0:i0 + len(a)] += a[:N - i0]
    print(L['id'], f"{L['t0']:6.2f} -> {L['t1']:6.2f}", ' '.join(w['w'] for w in L['words'])[:70])
voice = voice / np.abs(voice).max() * 0.89
with wave.open(f'{A}/voice.wav', 'w') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((voice * 32767).astype(np.int16).tobytes())

KEY = ['ثلاثة', 'آلاف', 'درهم', 'ناشف', 'وكيتقصف', 'جدتها', 'جملة', 'المنتوجات', 'فالمنتوجات', 'كديري', 'سخون', 'الطبيعية',
       'بالفوطة', 'بالجهد', 'ضعيف', 'يتنفش', 'فازك', 'المخدة', 'فاتر', 'القطن', 'حكان', 'تنعس', 'أنعم', 'تنفاش', 'الرابعة', 'الكومنتير', 'فالكومنتير']
for L in lines:
    for w in L['words']:
        w['k'] = 1 if re.sub(r'[.,،!؟?:…]+$', '', w['w']) in KEY else 0
    del L['s'], L['e']

TL = {'fps': FPS, 'total': TOTAL, 'end0': round(END0, 2), 'lines': lines}
open(f'{HERE}/timeline.js', 'w').write('window.TL=' + json.dumps(TL, ensure_ascii=False) + ';\n')
json.dump(TL, open(f'{A}/timeline.json', 'w'), ensure_ascii=False)
print('total', TOTAL)

# ---------- images: panel crop (1242x1150, aspect 1.08) + blurred background ----------
CROP = {'01-products': (.45, .5, 1.0), '02-frizzy': (.5, .5, 1.0), '03-grandma': (.42, .5, 1.0), '04-hot': (.55, .5, 1.0),
        '05-towel': (.45, .5, 1.0), '06-sleep': (.72, .55, .9), '07-fix': (.5, .5, .83), '08-healthy': (.47, .5, 1.0)}
for name, (cx, cy, hf) in CROP.items():
    im = Image.open(f'{HERE}/img/{name}.png').convert('RGB')
    W0, H0 = im.size
    h = H0 * hf; w = h * 1.08
    x0 = min(max(0, cx * W0 - w / 2), W0 - w); y0 = min(max(0, cy * H0 - h / 2), H0 - h)
    p = im.crop((int(x0), int(y0), int(x0 + w), int(y0 + h))).resize((1242, 1150), Image.LANCZOS)
    p = p.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    p.save(f'{HERE}/img/p-{name}.jpg', quality=92)
    bg = p.resize((540, 960)).filter(ImageFilter.GaussianBlur(28))
    bg = ImageEnhance.Brightness(bg).enhance(0.45).resize((1080, 1920))
    bg.save(f'{HERE}/img/bg-{name}.jpg', quality=85)
print('images ok')
