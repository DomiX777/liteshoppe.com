import numpy as np, wave
SR = 44100
class Track:
    def __init__(s, dur): s.n = int(SR * dur); s.out = np.zeros(s.n)
    def add(s, sig, at, g):
        i = int(at * SR); j = min(s.n, i + len(sig))
        if i < s.n: s.out[i:j] += sig[:j - i] * g
    def save(s, path):
        o = np.clip(s.out, -1, 1); w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((o * 32767).astype('<i2').tobytes()); w.close()
def t(L): return np.arange(int(SR * L)) / SR
def pop(f=520):
    x = t(.12); return np.sin(2 * np.pi * (f + 900 * np.exp(-x * 40)) * x) * np.exp(-x * 30)
def whoosh(L=.35, seed=1):
    x = np.random.default_rng(seed).standard_normal(int(SR * L)); tt = t(L)
    return np.convolve(x, np.ones(30) / 30, 'same') * np.sin(np.pi * tt / L) ** 2 * 3
def scribble(L=.6, seed=2):
    r = np.random.default_rng(seed); x = r.standard_normal(int(SR * L)); tt = t(L)
    hp = x - np.convolve(x, np.ones(6) / 6, 'same')
    strokes = (np.sin(2 * np.pi * 9 * tt + r.random() * 6) * .5 + .5) ** 3
    return hp * strokes * np.minimum(1, tt / .03) * np.minimum(1, (L - tt) / .08) * 1.2
def ding(f=1320):
    x = t(.9); return (np.sin(2 * np.pi * f * x) + .5 * np.sin(2 * np.pi * f * 1.5 * x) + .25 * np.sin(2 * np.pi * f * 2 * x)) * np.exp(-x * 5) * .5
def kaching():
    a = ding(2093) * .7; b = ding(2637) * .7; out = np.zeros(int(SR * 1.1)); out[:len(a)] += a; i = int(SR * .09); out[i:i + len(b)] += b[:len(out) - i]
    n = np.random.default_rng(5).standard_normal(int(SR * .06)) * np.exp(-t(.06) * 60); out[:len(n)] += n * .6
    return out
def sparkle():
    out = np.zeros(int(SR * .8))
    for k, f in enumerate([1568, 2093, 2637, 3136]):
        s = np.sin(2 * np.pi * f * t(.35)) * np.exp(-t(.35) * 12) * .35; i = int(SR * k * .07); out[i:i + len(s)] += s
    return out
def boing():
    x = t(.4); f = 180 + 260 * np.exp(-x * 8) * (1 + .3 * np.sin(2 * np.pi * 18 * x)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 6) * .6
def typing(L=.8, seed=3):
    out = np.zeros(int(SR * L)); r = np.random.default_rng(seed)
    for k in np.arange(0, L - .05, .07):
        c = r.standard_normal(int(SR * .02)) * np.exp(-t(.02) * 300); i = int(SR * (k + r.random() * .02)); out[i:i + len(c)] += c * .5
    return out
