"""Naqiva EP02 – SFX + emotional music bed (minor → major at the fix), ducked under voice."""
import numpy as np
HERE = __file__.rsplit('/', 1)[0]
# reuse the synth helpers from EP01 (everything before the SFX timeline)
src = open(f'{HERE}/../naqiva-ep01/build_mix.py', encoding='utf-8').read().split('sfx = np.zeros')[0]
exec(compile(src, 'ep01_helpers', 'exec'))   # defines SR, TL (ours), N, L, WF, generators, read/write, put helpers

sfx = np.zeros(N, np.float32)
def put(t, a, g=1.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    a = a[:N - i]; sfx[i:i + len(a)] += a * g

def WFn(lid, txt, n=0):
    ws = [w for w in L[lid]['words'] if w['w'].startswith(txt)]
    return ws[min(n, len(ws) - 1)]['s'] if ws else L[lid]['t0']

END0 = TL['end0']
# hook: cash counter ticks + impact
put(0.0, thump(), 0.5)
for i in range(16):
    put(0.25 + i * (WFn('A', 'درهم') - 0.3) / 16, click(), 0.25)
put(WFn('A', 'درهم'), ding(1568), 0.35)
# shot changes
shots = [WFn('A', 'وشعرها') - 0.1, WFn('B', 'جدتها') - 0.1, L['C']['t0'] - 0.25, L['D']['t0'] - 0.15, L['E']['t0'] - 0.15,
         L['F']['t0'] - 0.2, WFn('F', 'ومن') - 0.1, L['H']['t0'] - 0.2]
for s in shots: put(s - 0.25, whoosh(0.5, 0.12, 0.55), 0.4)
# mistakes: error buzz + hit
for t0 in [L['C']['t0'] - 0.25, L['D']['t0'] - 0.15, L['E']['t0'] - 0.15]:
    put(t0, thump(), 0.55)
    tt_ = np.arange(int(0.28 * SR)) / SR
    buzz = np.sign(np.sin(2 * np.pi * 140 * tt_)) * np.exp(-tt_ * 9) * 0.25
    put(t0 + 0.05, buzz, 0.5)
# fix checks
for w in ['فاتر', 'القطن', 'وكتنشفو']:
    put(WFn('F', w) - 0.15, pop(), 0.45); put(WFn('F', w), ding(1318.5), 0.3)
put(WFn('F', 'ومن') - 0.1, shimmer(1.6, 1046.5), 0.45)
# CTA grid pops + lock reveal
for i in range(3): put(L['H']['t0'] - 0.1 + i * 0.18, pop(), 0.4)
put(WFn('H', 'الرابعة') - 0.15, boing(), 0.35)
put(END0, whoosh(0.7, 0.08, 0.4), 0.45); put(END0 + 0.1, shimmer(2.0, 1046.5), 0.5)

# ---------- music: soft, story-like; minor until the fix, then major & brighter ----------
BPM = 84; beat = 60 / BPM; bar = 4 * beat
mus = np.zeros(N, np.float32)
def note(m): return 440 * 2 ** ((m - 69) / 12)
def mput(t, a, g=1.0):
    i = int(t * SR)
    if 0 <= i < N: a = a[:N - i]; mus[i:i + len(a)] += a * g
def pad(freqs, d):
    t = np.arange(int(d * SR)) / SR; y = np.zeros_like(t)
    for f in freqs:
        for det in (-0.5, 0.5): y += np.sin(2 * np.pi * (f + det) * t) + 0.2 * np.sin(2 * np.pi * 2 * (f + det) * t)
    return y * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.6) / len(freqs) * 0.09
def keys(f, d=1.2):
    t = np.arange(int(d * SR)) / SR
    y = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.1 * np.sin(2 * np.pi * 3 * f * t)
    return y * np.minimum(1, t / 0.004) * np.exp(-t * 2.6) * 0.14
FIX = L['F']['t0'] - 0.2
minor = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [52, 56, 59]]     # Am F C E
major = [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]]     # C G Am F
b = 0
while b * bar < TL['total']:
    t0 = b * bar; ch = (major if t0 >= FIX - 0.01 else minor)[b % 4]
    mput(t0, pad([note(m) for m in ch], bar + 0.4))
    mput(t0, pad([note(ch[0] - 12)], bar + 0.3), 0.7)
    for k, m in enumerate([ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12]):
        mput(t0 + k * beat, keys(note(m)), 0.9 if k == 0 else 0.6)
    if t0 >= FIX:
        for k in range(8):
            d = 0.05; n_ = np.random.default_rng(b * 8 + k).standard_normal(int(d * SR))
            mput(t0 + k * beat / 2, (n_ - lp(n_, 0.6)) * np.exp(-np.arange(len(n_)) / SR / 0.015) * 0.06)
    b += 1
tm = np.arange(N) / SR
mus *= np.minimum(1, tm / 0.6) * np.clip((TL['total'] - tm) / 1.8, 0, 1)

voice = read(f'{HERE}/audio/voice.wav')[:N]; voice = np.pad(voice, (0, N - len(voice)))
rms_ = np.sqrt(np.convolve(voice ** 2, np.ones(441) / 441, 'same'))
act = np.clip(np.convolve((rms_ > 0.02).astype(np.float32), np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same') * 2, 0, 1)
mix = voice + mus * (1 - 0.55 * act) * 0.5 + sfx * 0.42
mix = mix / np.abs(mix).max() * 0.95
write(f'{HERE}/audio/mix_raw.wav', mix); write(f'{HERE}/audio/music.wav', mus); write(f'{HERE}/audio/sfx.wav', sfx)
print('ok')
