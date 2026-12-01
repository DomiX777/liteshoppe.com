# "Two cafés" minimalist comparison video (style of the reference reel), Koprax POS.
import json, re, sys, wave, numpy as np
sys.path.insert(0, '.')
from sfxlib import *
src = open('build_pos2.py').read()
exec(src[src.index('def speech_spans'):src.index('scenes, t0, auds')].replace('len(cur) == 4','len(cur) == 7'))  # speech_spans + align
import subprocess
SRX = 44100
def load(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SRX), '-'], capture_output=True).stdout
    return np.frombuffer(raw, '<i2').astype(float) / 32767
TXT = ['جوج ديال الناس حلّو قهوة… نفس الزنقة، نفس المينيو، نفس الثمن.', 'ولكن كل واحد فيهم دار اختيار مختلف.',
 'الأول بقا خدام بالورقة والكالكيلاتريس… الكوموندات كيتلفو، الكوزينة كتغلط، والكليان كيتسناو.', 'وفالليل؟ الكيصة ما كتجيش… والستوك كيختفي، وما عارفش فين.',
 'التاني دخّل كوبراكس POS. الكوموند كتمشي ديريكت من الكاشير للكوزينة.', 'كيعرف كل درهم منين دخل وفين خرج، والستوك كيتحسب بوحدو.',
 'وكيشوف كلشي من التيليفون، حتى وهو فالدار.', 'من بعد ستة شهور… الأول عيا، وبدا كيفكر يسد.', 'والتاني؟ القهوة عامرة… وكيحل الفرع التاني.',
 'النجاح ماشي فشحال كتخدم… النجاح فكيفاش كتخدم.', 'بغيتي تكون التاني؟ كتب "POS" فالكومونتير، ولا راسلنا دابا.']
GAP = [.5, .35, .45, .4, .45, .3, .45, .5, .5, .6, 1.2]
scenes, t0, auds = [], 0.0, []
for i, txt in enumerate(TXT):
    x = load(f'vo4/v{i + 1}.mp3'); lead = .3 if i == 0 else .15; d = lead + len(x) / SRX + GAP[i]
    scenes.append({'id': f'v{i + 1}', 'start': round(t0, 3), 'dur': round(d, 3), 'lead': lead, 'caps': align(txt, x, lead)})
    auds.append((t0 + lead, x)); t0 += d
TOTAL = round(t0, 3)
open('ins_two.js', 'w').write('window.SCN=' + json.dumps(scenes, ensure_ascii=False) + f';\nwindow.TOTAL2={TOTAL};\n')
N = int(TOTAL * SRX) + SRX; vo = np.zeros(N)
for at, x in auds: i = int(at * SRX); vo[i:i + len(x)] += x
w = wave.open('vo_two.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRX); w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
tr = Track(TOTAL)
for s in scenes[1:]: tr.add(whoosh(.5, 3), s['start'] - .2, .12)
for s in scenes:
    if s['id'] in ('v5', 'v9'): tr.add(ding(990), s['start'] + .5, .18)
    if s['id'] == 'v11': tr.add(sparkle(), s['start'] + .2, .2)
tr.save('sfx_two.wav')
print('total', TOTAL)
