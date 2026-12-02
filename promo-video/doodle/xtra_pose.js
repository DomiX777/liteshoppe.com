// Koprax remake of the "management system" doodle reel: 11 voiced scenes, mascot talks.
(function () {
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), P = (t, a, d) => cl((t - a) / d);
  const eo = x => 1 - Math.pow(1 - x, 3), eb = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const pst = (t, a, d = .3, y = 40) => { const k = P(t, a, d), e = eb(k); return k <= 0 ? 'display:none' : `opacity:${cl(k * 4)};transform:translateY(${(1 - e) * y}px) scale(${lerp(.4, 1, e)})`; };
  const out = (t, a, d = .2) => `opacity:${1 - P(t, a, d)}`;
  const box = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
  const chip = (x, y, txt, t, a, bg = '#fff', col = '#1d2a4d', fs = 34) => box(x, y, 'auto', 'auto', `<div class="bubble" style="font-size:${fs}px;background:${bg};color:${col};direction:rtl">${txt}</div>`, pst(t, a) + ';white-space:nowrap');
  const K = '#1b1f2e', ORG = '#e0673f', GRN = '#3e9a52', RED = '#d94848';
  const float = (t, a = 6, s = 1.6, ph = 0) => `translateY(${Math.sin(t * s + ph) * a}px)`;
  const svg = (vb, inner, extra = '') => `<svg viewBox="${vb}" style="width:100%;height:100%;overflow:visible" ${extra}><g filter="url(#boil)">${inner}</g></svg>`;
  const SW = (w = 6) => `stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const WT = {}; (window.SCN || []).forEach(sc => { const m = {}; sc.caps.forEach(c => c[0].forEach(([w, t]) => { if (m[w] === undefined) m[w] = t - sc.lead; })); WT[sc.id] = m; });
  const w = (id, word, d) => (WT[id] && WT[id][word] !== undefined ? WT[id][word] : d);
  // phase helper: visible between a and b with pop-in / fade-out
  const ph = (lt, a, b, html, x, y, wd, ht, y0 = 50) => lt < a || lt > b + .2 ? '' : box(x, y, wd, ht, html, pst(lt, a, .32, y0) + (lt > b ? `;opacity:${1 - P(lt, b, .2)}` : ''));
  const paper = `<rect x="6" y="4" width="52" height="66" rx="4" fill="#fff" ${SW(5)}/><path d="M16 20 H48 M16 32 H48 M16 44 H40 M16 56 H44" ${SW(3)}/>`;
  const cash = `<rect x="4" y="16" width="96" height="52" rx="6" fill="#9fe0a8" ${SW(5)}/><circle cx="52" cy="42" r="14" fill="#dff3e1" ${SW(4)}/><path d="M48 36 Q56 34 56 40 Q48 44 56 48" fill="none" ${SW(3)}/>`;
  const wing = (dx, flip) => `<path d="M${dx} 18 Q${dx + (flip ? 30 : -30)} -14 ${dx + (flip ? 44 : -44)} 4 Q${dx + (flip ? 30 : -30)} 6 ${dx} 26 Z" fill="#fff" ${SW(4)}/>`;
  const S = {};

  S.e01 = lt => {
    const id = 'e01'; let h = '';
    const t2 = w(id, 'وكتلقى', 2.5);
    h += ph(lt, -.1, t2 - .15, `<div style="transform:${float(lt, 4)}">${HD.icon('restaurant')}</div>`, 560, 330, 360, 360);
    h += ph(lt, w(id, 'قهوة', 1.4) - .1, t2 - .15, `<div style="font-size:90px">☕</div>`, 900, 600, 120, 120);
    h += ph(lt, w(id, 'سناك…', 2.2) - .1, t2 - .15, `<div style="font-size:90px">🥪</div>`, 470, 600, 120, 120);
    if (lt > t2) {
      h += box(700, 470, 230, 420, person({ pose: 'stressed', mood: 'sad', sweat: true }), pst(lt, t2, .35, 50));
      for (let i = 0; i < 3; i++) { const a = lt * 3 + i * 2.1; h += box(790 + Math.cos(a) * 120, 360 + Math.sin(a) * 50 - 30, 64, 74, svg('0 0 64 74', paper), `opacity:${P(lt, t2 + .2, .3)};transform:rotate(${Math.sin(a) * 25}deg)`); }
    }
    return { bg: '#fde3d6', tag: '', html: h, pose: lt < t2 ? 'point' : 'shrug', mood: lt < t2 ? 'happy' : 'happy' };
  };
  S.e02 = lt => {
    const id = 'e02'; let h = '';
    const T = ['الكوموندات،', 'الكيصة،', 'شكون', 'الستوك،', 'والخدّامة'].map((x, i) => w(id, x, [0.1, .8, 1.7, 2.8, 3.5][i]) - .15);
    // 1 orders: pile of tickets
    h += ph(lt, T[0], T[1], svg('0 0 300 260', [0, 1, 2].map(i => `<g transform="translate(${30 + i * 70},${20 + (i % 2) * 40}) rotate(${(i - 1) * 12} 32 37)">${paper}</g>`).join('')), 560, 380, 360, 300);
    // 2 cash flying away "bye bye"
    if (lt > T[1] && lt < T[2] + .2) {
      const k = P(lt, T[1], 1.0);
      h += box(lerp(620, 820, k), lerp(560, 330, k), 130, 90, svg('0 0 104 84', wing(10, false) + wing(94, true) + cash), `opacity:${1 - P(lt, T[2], .2)};transform:rotate(${-10 + Math.sin(lt * 10) * 6}deg)`);
      h += box(600, 760, 130, 90, svg('0 0 104 84', cash), out(lt, T[2]));
      h += box(650, 640, 40, 110, svg('0 0 40 110', `<path d="M20 106 V10 M8 24 L20 8 L32 24" fill="none" stroke="${GRN}" stroke-width="7" stroke-linecap="round"/>`), out(lt, T[2]));
      h += box(840, 440, 220, 70, `<div style="font:400 46px PatrickHand;color:${K};direction:ltr;transform:rotate(-8deg)">bye bye!</div>`, pst(lt, T[1] + .1, .3) + ';' + out(lt, T[2]));
    }
    // 3 who paid? two people exchanging cash
    if (lt > T[2] && lt < T[3] + .2) {
      h += box(600, 470, 200, 380, person({ pose: 'tray', item: 'cash', mood: 'happy' }), pst(lt, T[2], .3) + ';' + out(lt, T[3]));
      h += box(800, 470, 200, 380, person({ pose: 'stand', mood: 'happy' }), pst(lt, T[2] + .1, .3) + ';' + out(lt, T[3]));
      h += box(780, 380, 120, 90, `<div class="bubble" style="font-size:40px;padding:4px 16px">…?</div>`, pst(lt, T[2] + .3, .3) + ';' + out(lt, T[3]));
    }
    // 4 stock: calculator / box with ?
    h += ph(lt, T[3], T[4], `<div style="position:relative;width:100%;height:100%">${HD.icon('calc')}<div style="position:absolute;right:-40px;top:-40px;font:1000 90px Cairo;color:${K}">?</div></div>`, 640, 420, 280, 280);
    // 5 team: board with 3 people
    if (lt > T[4]) {
      h += box(620, 360, 380, 200, svg('0 0 380 200', `<rect x="6" y="6" width="368" height="188" rx="10" fill="#fff" ${SW(6)}/>` + [0, 1, 2, 3].map(i => `<rect x="${24 + i * 88}" y="30" width="70" height="60" fill="${['#ffc83d', '#5a7fd6', '#e0673f', '#3e9a52'][i]}" ${SW(4)}/><path d="M${30 + i * 88} 112 H${88 + i * 88} M${30 + i * 88} 140 H${76 + i * 88}" ${SW(3)}/>`).join('')), pst(lt, T[4], .35));
      [0, 1].forEach(i => { h += box(660 + i * 160, 560, 180, 330, person({ pose: i ? 'happy' : 'stand', mood: 'happy' }), pst(lt, T[4] + .2 + i * .15, .3)); });
    }
    return { bg: '#fde3d6', tag: '', html: h, pose: lt < T[1] ? 'present' : lt < T[3] ? 'point' : 'pointUp', mood: lt > T[1] && lt < T[2] ? 'sad' : 'happy' };
  };
  S.e03 = lt => {
    let h = '';
    h += box(640, 360, 360, 560, svg('0 0 360 560', [0, 1, 2, 3, 4, 5].map(i => { const r = 50 + i * 22, y = 90 + i * 76; return `<ellipse cx="180" cy="${y}" rx="${r}" ry="${18 + i * 3}" fill="none" ${SW(5)} transform="rotate(${Math.sin(lt * 4 + i) * 6} 180 ${y})"/>`; }).join('') + `<text x="300" y="440" font-size="70" font-weight="900" fill="${K}">?</text>`), pst(lt, 0, .35));
    for (let i = 0; i < 4; i++) { const a = lt * 2.4 + i * 1.6; h += box(780 + Math.cos(a) * 200, 380 + Math.sin(a) * 120, 64, 74, svg('0 0 64 74', i === 3 ? `<g transform="translate(0,10) scale(.6)">${wing(10, false) + wing(94, true) + cash}</g>` : paper), `transform:rotate(${Math.sin(a) * 30}deg)`); }
    h += box(560, 520, 70, 100, svg('0 0 70 100', `<rect x="10" y="6" width="50" height="88" rx="9" fill="#fff" ${SW(5)}/><path d="M2 30 L-8 20 M2 50 L-10 50 M68 30 L78 20 M68 50 L80 50" ${SW(4)}/>`), `transform:rotate(${Math.sin(lt * 30) * 8}deg)`);
    return { bg: '#fde3d6', tag: '', html: h, pose: 'shrug', mood: 'happy', dizzy: true };
  };
  S.e04 = lt => {
    let h = '';
    const k = eo(P(lt, .7, .5));
    h += box(560, 330, 480, 140, `<div style="font:400 120px PatrickHand;color:${K};text-align:center;letter-spacing:2px">Koprax</div><div style="height:8px;background:${'#5a7fd6'};border-radius:4px;width:${70 * k}%;margin:-6px auto 0"></div>`, pst(lt, .7, .35, 30));
    h += box(520, 560, 300, 220, svg('0 0 300 220', `<path d="M10 200 Q60 60 280 40 L290 90 Q120 110 40 210 Z" fill="${ORG}" ${SW(5)} opacity=".9"/><path d="M30 214 Q40 200 50 190 M10 170 L40 160" ${SW(4)}/>`), pst(lt, .2, .3, 0) + `;clip-path:inset(0 ${100 - 100 * eo(P(lt, .2, .5))}% 0 0)`);
    h += box(760, 520, 260, 260, `<div style="position:relative;width:100%;height:100%;transform:${float(lt, 5)}">${HD.icon('pos')}<div style="position:absolute;left:35%;top:22%;font-size:60px">😃</div></div>`, pst(lt, .5, .35));
    ['✦', '✦'].forEach((s, i) => { h += box(i ? 1000 : 600, i ? 720 : 330, 50, 50, `<div style="font-size:46px;color:#ffc83d;transform:scale(${1 + .3 * Math.sin(lt * 6 + i)})">${s}</div>`, pst(lt, .9 + i * .1, .3)); });
    return { bg: '#dff3e1', tag: '', html: h, pose: 'cheer', mood: 'happy' };
  };
  S.e05 = lt => {
    const id = 'e05'; let h = '';
    const tS = w(id, 'ساهل', 2.6), tE = w(id, 'بلا', 5.4) - .15;
    if (lt < tE) {
      h += box(620, 390, 400, 290, svg('0 0 400 290', `<rect x="30" y="10" width="340" height="220" rx="12" fill="#fff" ${SW(6)}/><rect x="50" y="30" width="300" height="180" fill="#f6f7fb" ${SW(3)}/>` + [0, 1, 2, 3, 4].map(i => HD.sh('rect', `x="${80 + i * 42}" y="${180 - (30 + i * 22) * eo(P(lt, .3 + i * .1, .5))}" width="28" height="${(30 + i * 22) * eo(P(lt, .3 + i * .1, .5))}"`, ['blue', 'purple', 'blue', 'green', 'teal'][i])).join('') + `<path d="M270 160 L300 120 L320 135 L345 85" fill="none" stroke="${GRN}" stroke-width="6" stroke-linecap="round"/><path d="M0 240 H400 L380 270 H20 Z" fill="#eef0f4" ${SW(6)}/>`), pst(lt, 0, .35) + ';' + out(lt, tE));
      h += box(700, 690, 160, 110, svg('0 0 160 110', [[50, 55, 36], [110, 70, 26]].map(([x, y, r], i) => `<g transform="rotate(${lt * (i ? -80 : 60)} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${r}" fill="${HD.PAL.teal[0]}" ${SW(5)}/><circle cx="${x}" cy="${y}" r="${r / 3}" fill="#fff" ${SW(4)}/>${[0, 1, 2, 3, 4, 5].map(j => `<path d="M${x} ${y - r} L${x} ${y - r - 10}" ${SW(8)} transform="rotate(${j * 60} ${x} ${y})"/>`).join('')}</g>`).join('')), pst(lt, .5, .3) + ';' + out(lt, tS - .1));
      h += box(900, 300, 90, 110, `<div style="font-size:84px;filter:drop-shadow(0 0 ${8 + 6 * Math.sin(lt * 6)}px #ffd84a)">💡</div>`, pst(lt, 1.0, .3) + ';' + out(lt, tS - .1));
      if (lt > tS) { // "easy": a big button pressed with one finger
        const tap = P(lt, tS + .45, .12) * (1 - P(lt, tS + .6, .15));
        h += box(640, 720, 360, 110, `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#3e9a52;border:6px solid ${K};border-radius:24px;box-shadow:0 ${10 - tap * 8}px 0 ${K};transform:translateY(${tap * 8}px);font:1000 46px Cairo;color:#fff;direction:rtl;white-space:nowrap">✓ كليك وحدة</div>`, pst(lt, tS, .3) + ';' + out(lt, tE));
        h += box(900 - tap * 10, 780 + (1 - tap) * 40 - tap * 6, 110, 120, `<div style="font-size:96px;transform:rotate(-15deg)">👆</div>`, pst(lt, tS + .15, .3) + ';' + out(lt, tE));
        if (lt > tS + .5) h += box(1000, 700, 50, 50, `<div style="font-size:44px;color:#ffc83d;transform:scale(${1 + .3 * Math.sin(lt * 8)})">✦</div>`, pst(lt, tS + .5, .25) + ';' + out(lt, tE));
      }
    } else {
      [0, 1, 2].forEach(i => { h += box(640, 420 + i * 110, 360, 90, svg('0 0 360 90', `<circle cx="40" cy="45" r="30" fill="#5fcf86" ${SW(5)}/><path d="M26 46 L37 57 L56 34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M100 45 H${100 + 220 * eo(P(lt, tE + i * .15, .4))}" stroke="${['#3fb6a8', '#8a63d2', '#e0a800'][i]}" stroke-width="8" stroke-linecap="round"/>`), pst(lt, tE + i * .15, .3)); });
    }
    return { bg: '#dff3e1', tag: '', html: h, pose: lt < tS ? 'present' : lt < tE ? 'thumbs' : 'pointUp', mood: 'happy' };
  };
  S.e06 = lt => {
    const id = 'e06'; let h = '';
    const tK = w(id, 'الكوموند', 1.3) - .2, tM = w(id, 'وكتعرف', 4.3) - .2;
    if (lt < tK + .1) h += box(620, 380, 400, 290, svg('0 0 400 290', `<rect x="30" y="10" width="340" height="220" rx="12" fill="#fff" ${SW(6)}/><rect x="50" y="30" width="300" height="180" fill="#f6f7fb" ${SW(3)}/>` + [0, 1, 2, 3, 4].map(i => HD.sh('rect', `x="${80 + i * 42}" y="${180 - (30 + i * 22)}" width="28" height="${30 + i * 22}"`, ['blue', 'purple', 'blue', 'green', 'teal'][i])).join('') + `<path d="M0 240 H400 L380 270 H20 Z" fill="#eef0f4" ${SW(6)}/>`), pst(lt, -.1, .3) + ';' + out(lt, tK - .1));
    if (lt < tM) {
      h += box(560, 380, 220, 220, HD.icon('pos'), pst(lt, tK, .35));
      h += chip(580, 600, '🧾 الكاشير', lt, tK + .2, '#fff', '#1d2a4d', 30);
      h += box(830, 380, 220, 220, HD.icon('chef'), pst(lt, w(id, 'للكوزينة،', 4.0) - .4, .35));
      h += chip(850, 600, '🍳 الكوزينة', lt, w(id, 'للكوزينة،', 4.0) - .2, '#fff', '#1d2a4d', 30);
      if (lt > w(id, 'كتمشي', 2.5)) { const q = ((lt - w(id, 'كتمشي', 2.5)) % 1.3) / 1.3; h += box(lerp(720, 860, q), 420 - Math.sin(q * Math.PI) * 90, 64, 74, svg('0 0 64 74', paper), `opacity:${Math.sin(q * Math.PI)}`); }
      h += box(600, 720, 'auto', 'auto', `<div class="bubble" style="font-size:36px;background:#ffc83d">⚡ نيشان</div>`, pst(lt, w(id, 'نيشان', 2.9) - .1, .3) + ';white-space:nowrap');
    } else {
      h += box(620, 380, 400, 290, svg('0 0 400 290', `<rect x="30" y="10" width="340" height="220" rx="12" fill="#fff" ${SW(6)}/><rect x="50" y="30" width="300" height="180" fill="#f6f7fb" ${SW(3)}/>` + [0, 1, 2, 3, 4].map(i => HD.sh('rect', `x="${80 + i * 42}" y="${180 - (30 + i * 22)}" width="28" height="${30 + i * 22}"`, ['blue', 'purple', 'blue', 'green', 'teal'][i])).join('') + `<path d="M0 240 H400 L380 270 H20 Z" fill="#eef0f4" ${SW(6)}/>`), pst(lt, tM, .35));
      const kI = P(lt, w(id, 'دخل', 5.0) - .2, .4), kO = P(lt, w(id, 'خرج.', 5.8) - .2, .4);
      h += box(680, 700, 120, 200, svg('0 0 120 200', `<path d="M60 190 V${190 - 160 * kI} M40 ${50 + 120 * (1 - kI)} L60 ${30 + 160 * (1 - kI)} L80 ${50 + 120 * (1 - kI)}" fill="none" stroke="${GRN}" stroke-width="8" stroke-linecap="round"/>`) + `<div style="font:400 40px PatrickHand;color:${GRN};text-align:center;direction:ltr;opacity:${kI}">+DH</div>`, '');
      h += box(860, 700, 120, 200, svg('0 0 120 200', `<path d="M60 10 V${10 + 160 * kO} M40 ${150 - 120 * (1 - kO)} L60 ${170 - 160 * (1 - kO)} L80 ${150 - 120 * (1 - kO)}" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`) + `<div style="font:400 40px PatrickHand;color:${RED};text-align:center;direction:ltr;opacity:${kO}">−DH</div>`, '');
    }
    return { bg: '#dde7fb', tag: '', html: h, pose: lt < tK ? 'present' : lt < tM ? 'point' : 'pointUp', mood: 'happy' };
  };
  S.e07 = lt => {
    const id = 'e07'; let h = '';
    const tA = w(id, 'كتعرف', 1.2) - .15, tT = w(id, 'وكتنظم', 3.4) - .15;
    h += ph(lt, -.05, tA, `<div style="display:flex;gap:14px;align-items:flex-end;height:100%">${[['🍅', .25, RED], ['🧅', .6, GRN], ['☕', .8, GRN], ['🥖', .5, '#e0a800']].map(([e, v, c], i) => `<div style="flex:1;text-align:center"><div style="height:${260 * v * eo(P(lt, .1 + i * .08, .5))}px;background:${c};border:5px solid ${K};border-radius:8px"></div><div style="font-size:50px">${e}</div></div>`).join('')}</div>`, 620, 380, 380, 380);
    if (lt > tA && lt < tT + .2) {
      h += box(620, 380, 400, 420, svg('0 0 400 420', `<path d="M20 20 V400 H390" fill="none" ${SW(6)}/>` + [0, 1, 2, 3].map(i => HD.sh('rect', `x="${50 + i * 80}" y="${400 - (90 + i * 70) * eo(P(lt, tA + i * .1, .4))}" width="56" height="${(90 + i * 70) * eo(P(lt, tA + i * .1, .4))}"`, ['teal', 'blue', 'purple', 'green'][i])).join('') + `<path d="M40 330 Q200 240 330 70" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="${420 * (1 - P(lt, tA + .3, .6))}"/>`), pst(lt, tA, .3) + ';' + out(lt, tT));
      h += box(950, 330, 90, 90, `<div style="font-size:76px;transform:rotate(-30deg) translateY(${-Math.abs(Math.sin(lt * 4)) * 10}px)">🚀</div>`, pst(lt, tA + .6, .3) + ';' + out(lt, tT));
    }
    if (lt > tT) {
      h += box(640, 330, 360, 180, svg('0 0 360 180', `<rect x="6" y="6" width="348" height="168" rx="10" fill="#fff" ${SW(6)}/>` + [0, 1, 2].map(i => HD.sh('rect', `x="${30 + i * 110}" y="${120 - 40 - i * 20}" width="70" height="${40 + i * 20}"`, ['blue', 'green', 'purple'][i])).join('')), pst(lt, tT, .35));
      [0, 1, 2].forEach(i => { h += box(620 + i * 140, 500, 170, 320, person({ pose: 'happy', mood: 'grin' }), pst(lt, tT + .2 + i * .12, .3) + `;transform:translateY(${-Math.abs(Math.sin(lt * 5 + i)) * 14}px)`); });
      for (let i = 0; i < 10; i++) { const k = P(lt, tT + .4 + (i % 4) * .08, 1.6); if (k > 0) h += box(820 + Math.cos(i * 1.9) * 260 * k, 360 + Math.sin(i * 1.9) * 140 * k + k * k * 160, 22, 22, '', `background:${['#ffc83d', '#5fcf86', '#5a7fd6', '#e0673f'][i % 4]};border-radius:4px;transform:rotate(${i * 40 + k * 300}deg);opacity:${1 - k}`); }
    }
    return { bg: '#dde7fb', tag: '', html: h, pose: lt < tT ? 'present' : 'cheer', mood: 'happy' };
  };
  S.e08 = lt => {
    let h = '';
    h += box(640, 560, 380, 300, svg('0 0 380 300', `<path d="M10 290 Q190 40 370 290 Z" fill="#fff" ${SW(6)}/>` + [[80, 230, -10], [150, 200, 8], [220, 210, -6], [290, 240, 12], [130, 150, 0], [200, 140, -12], [250, 170, 6], [110, 260, 4], [180, 250, -4], [260, 270, 9]].map(([x, y, r]) => `<g transform="translate(${x - 20},${y - 25}) rotate(${r} 20 25) scale(.62)">${paper}</g>`).join('') + `<circle cx="190" cy="105" r="30" fill="#fff" ${SW(5)}/><circle cx="180" cy="100" r="4" fill="${K}"/><circle cx="200" cy="100" r="4" fill="${K}"/><ellipse cx="190" cy="118" rx="6" ry="8" fill="${K}"/><path d="M150 90 L120 40 M230 90 L260 40" ${SW(6)}/><circle cx="120" cy="40" r="9" fill="#fff" ${SW(4)}/><circle cx="260" cy="40" r="9" fill="#fff" ${SW(4)}/>`), pst(lt, -.05, .35));
    h += box(800, 420, 'auto', 'auto', `<div class="bubble" style="font:400 44px PatrickHand;direction:ltr;padding:4px 20px">HELP!</div>`, pst(lt, .5, .3) + ';white-space:nowrap');
    for (let i = 0; i < 3; i++) { const a = lt * 2 + i * 2.1; h += box(640 + i * 150 + Math.sin(a) * 20, 330 + Math.cos(a) * 20, 64, 74, svg('0 0 64 74', paper), `transform:rotate(${Math.sin(a) * 25}deg);opacity:${P(lt, w('e08', 'والحسابات', 2.3) - .2 + i * .1, .3)}`); }
    if (lt > w('e08', 'المخلّطة…', 2.6) - .3) h += box(940, 330, 80, 100, `<div style="font:1000 90px Cairo;color:${K}">?</div>`, pst(lt, w('e08', 'المخلّطة…', 2.6) - .3, .3));
    return { bg: '#fde3d6', tag: '', html: h, pose: 'shrug', mood: 'sad' };
  };
  S.e09 = lt => {
    const id = 'e09'; let h = '';
    const tM = w(id, 'وتحت', 2.0) - .1, tP = w(id, 'حتى', 3.2) - .1;
    if (lt < tM) {
      [0, 1].forEach(r => { h += box(660, 420 + r * 220, 360, 180, svg('0 0 360 180', [0, 1, 2, 3, 4, 5].map(i => `<rect x="${10 + i * 56}" y="10" width="46" height="150" rx="5" fill="${['#e0673f', '#5a7fd6', '#ffc83d', '#3e9a52', '#8a63d2', '#3fb6a8'][(i + r * 2) % 6]}" ${SW(5)}/><rect x="${20 + i * 56}" y="30" width="26" height="22" fill="#fff" ${SW(3)}/>`).join('') + `<path d="M0 168 H360" ${SW(6)}/>`), pst(lt, r * .2, .35)); });
      h += box(880, 320, 90, 90, svg('0 0 90 90', `<circle cx="45" cy="45" r="36" fill="#5fcf86" ${SW(5)}/><path d="M28 46 L41 59 L64 32" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`), pst(lt, w(id, 'مرتّب،', 1.3) - .1, .3));
      ['✦', '✦'].forEach((s, i) => { h += box(i ? 1000 : 700, i ? 420 : 330, 50, 50, `<div style="font-size:44px;color:#ffc83d">${s}</div>`, pst(lt, .6 + i * .2, .3)); });
    } else if (lt < tP) {
      h += box(620, 390, 400, 290, svg('0 0 400 290', `<rect x="30" y="10" width="340" height="220" rx="12" fill="#fff" ${SW(6)}/><rect x="50" y="30" width="300" height="180" fill="#f6f7fb" ${SW(3)}/>` + [0, 1, 2, 3, 4].map(i => HD.sh('rect', `x="${80 + i * 42}" y="${180 - (30 + i * 22)}" width="28" height="${30 + i * 22}"`, ['blue', 'purple', 'blue', 'green', 'teal'][i])).join('') + `<path d="M0 240 H400 L380 270 H20 Z" fill="#eef0f4" ${SW(6)}/>`), pst(lt, tM, .3));
      const mx = lerp(760, 900, (Math.sin(lt * 2) + 1) / 2);
      h += box(mx, 520, 180, 180, svg('0 0 180 180', `<circle cx="70" cy="70" r="52" fill="rgba(255,255,255,.4)" ${SW(8)}/><path d="M108 108 L165 165" ${SW(16)}/>`), pst(lt, tM + .2, .3));
    } else {
      h += box(700, 340, 260, 470, `<div style="width:100%;height:100%;background:#fff;border:8px solid ${K};border-radius:44px;box-shadow:8px 8px 0 ${K};padding:40px 18px;box-sizing:border-box;direction:ltr"><div style="font:900 26px Cairo;color:${GRN}">📈 Koprax</div><div style="font:1000 46px Cairo;color:#1d2a4d">9,840 DH</div><div style="display:flex;gap:8px;align-items:flex-end;height:160px;margin-top:16px">${[50, 80, 60, 110, 140].map((v, i) => `<div style="flex:1;height:${v * eo(P(lt, tP + .2 + i * .08, .4))}px;background:${HD.PAL.green[0]};border:4px solid ${K};border-radius:5px"></div>`).join('')}</div></div>`, pst(lt, tP, .35));
    }
    return { bg: '#dde7fb', tag: '', html: h, pose: lt < tM ? 'present' : lt < tP ? 'hips' : 'thumbs', mood: 'happy', glasses: lt > tM && lt < tP };
  };
  S.e10 = lt => {
    const id = 'e10'; let h = '';
    const tC = w(id, 'نسهّلو', 3.7) - .15, tG = w(id, 'وتبقى', 5.2) - .15;
    if (lt < tC) {
      const k = eo(P(lt, 1.6, .5));
      h += box(660, 400, 340, 340, svg('0 0 340 340', [150, 110, 70, 30].map((r, i) => `<circle cx="160" cy="180" r="${r}" fill="${i % 2 ? '#fff' : '#f0a0a0'}" ${SW(6)}/>`).join('') + `<g transform="translate(${lerp(200, 0, k)},${lerp(-200, 0, k)})"><path d="M160 180 L300 40" ${SW(7)}/><path d="M300 40 L280 30 M300 40 L310 60" stroke="#5a7fd6" stroke-width="10" stroke-linecap="round"/></g>`), pst(lt, -.05, .35));
      h += box(1000, 360, 50, 50, `<div style="font-size:44px;color:#ffc83d">✦</div>`, pst(lt, 2.1, .3));
    } else if (lt < tG) {
      h += box(640, 380, 380, 380, svg('0 0 380 380', `<rect x="10" y="40" width="360" height="320" rx="16" fill="#fff" ${SW(7)}/><rect x="10" y="40" width="360" height="70" rx="16" fill="${ORG}" ${SW(7)}/><path d="M80 20 V60 M300 20 V60" ${SW(10)}/>` + [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => { const n = r * 5 + c, on = n < Math.floor(P(lt, tC + .2, 1.6) * 20); return `<rect x="${32 + c * 66}" y="${130 + r * 54}" width="50" height="40" rx="6" fill="${on ? '#dff3e1' : '#fff'}" ${SW(4)}/>${on ? `<path d="M${44 + c * 66} ${150 + r * 54} L${54 + c * 66} ${160 + r * 54} L${72 + c * 66} ${140 + r * 54}" fill="none" stroke="${GRN}" stroke-width="5" stroke-linecap="round"/>` : ''}`; }).join('')).join('')), pst(lt, tC, .35));
    } else {
      const g = eo(P(lt, tG + .1, 1.6));
      h += box(680, 330, 320, 560, svg('0 0 320 560', HD.sh('path', 'd="M90 440 L230 440 L210 550 L110 550 Z"', 'orange') + `<path d="M160 440 Q150 ${440 - 300 * g} 165 ${440 - 330 * g}" fill="none" stroke="${GRN}" stroke-width="10" stroke-linecap="round"/>` + [[120, 300, .3], [205, 240, .5], [110, 180, .7], [200, 120, .85]].map(([x, y, a]) => { const k = P(g, a, .15); return k > 0 ? `<path d="M160 ${y} L${x} ${y}" stroke="${GRN}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${26 * k}" fill="#ffc83d" ${SW(4)}/><text x="${x - 14}" y="${y + 7}" font-size="${18 * k}" font-weight="900" fill="${K}">DH</text>` : ''; }).join('') + `<path d="M290 ${520 - 380 * g} V520 M276 ${540 - 380 * g} L290 ${520 - 380 * g} L304 ${540 - 380 * g}" fill="none" stroke="${GRN}" stroke-width="7" stroke-linecap="round" opacity="${P(g, .5, .3)}"/>`), pst(lt, tG, .35));
      h += box(980, 330, 50, 50, `<div style="font-size:44px;color:#ffc83d">✦</div>`, pst(lt, tG + .8, .3));
    }
    return { bg: '#ebe1fb', tag: '', html: h, pose: lt < tC ? 'point' : lt < tG ? 'present' : 'thumbs', mood: 'happy' };
  };
  S.e11 = lt => {
    let h = '';
    h += box(450, 340, 600, 170, `<div style="font:400 108px PatrickHand;color:${K};text-align:center;line-height:1">Koprax <span style="color:#5a7fd6">POS</span></div><div style="height:8px;background:#5a7fd6;border-radius:4px;width:${80 * eo(P(lt, .3, .5))}%;margin:6px auto 0"></div>`, pst(lt, 0, .35, 30));
    h += box(690, 540, 180, 180, `<div style="font-size:140px;transform:rotate(-30deg) translateY(${-Math.abs(Math.sin(lt * 3)) * 18}px)">🚀</div>`, pst(lt, .4, .35));
    h += box(450, 800, 600, 90, `<div style="text-align:center;font:900 56px Cairo;color:${K};direction:rtl;white-space:nowrap">السيستيم اللي</div>`, pst(lt, 1.0, .35, 30));
    h += box(450, 890, 600, 100, `<div style="text-align:center;direction:rtl"><span style="display:inline-block;font:1000 62px Cairo;color:${K};background:#ffc83d;border-radius:14px;padding:2px 22px;white-space:nowrap">كيخدم بلاصتك</span></div>`, pst(lt, 1.5, .35, 30));
    ['✦', '✦'].forEach((s, i) => { h += box(i ? 1010 : 520, i ? 560 : 300, 50, 50, `<div style="font-size:46px;color:#ffc83d;transform:scale(${1 + .3 * Math.sin(lt * 6 + i)})">${s}</div>`, pst(lt, .5 + i * .2, .3)); });
    return { bg: '#fff1c7', tag: '', html: h, pose: lt < 2.5 ? 'cheer' : 'wave', mood: 'happy', noScale: true };
  };
  // FUN 1: you are the cashier, the waiter AND the cook
  S.g1 = lt => {
    const id = 'g1'; let h = '';
    const T = ['الكاشير،', 'السرور،', 'الطبّاخ!'].map((x, i) => w(id, x, [1.3, 2.4, 3.5][i]) - .2);
    const P3 = [{ item: 'cash', pose: 'stand' }, { pose: 'tray', item: 'tray' }, { hat: true, apron: true, pose: 'stand' }];
    const L3 = ['كاشير', 'سرور', 'طبّاخ'];
    P3.forEach((o, i) => {
      if (lt < T[i]) return;
      const x = 450 + i * 160, bob = Math.sin(lt * 9 + i * 2) * 6;
      h += box(x, 470, 190, 420, `<div style="width:100%;height:100%;transform:translateY(${bob}px) rotate(${Math.sin(lt * 7 + i) * 3}deg)">${person({ mood: 'sad', sweat: true, ...o })}</div>`, pst(lt, T[i], .3));
      h += box(x, 420, 190, 60, `<div style="text-align:center"><span style="display:inline-block;font:900 32px Cairo;color:#1d2a4d;background:#fff;border:4px solid ${K};border-radius:12px;padding:0 12px;white-space:nowrap">${L3[i]}</span></div>`, pst(lt, T[i] + .05, .3));
    });
    if (lt > T[2] + .3) { // the pan is burning
      for (let i = 0; i < 4; i++) { const k = ((lt * .9 + i * .25) % 1); h += box(790 + Math.sin(i * 2 + lt * 2) * 16, 560 - k * 160, 60, 60, `<div style="width:60px;height:60px;border-radius:50%;background:#9aa0aa;opacity:${.55 * (1 - k)};transform:scale(${.5 + k})"></div>`); }
      h += box(800, 600, 80, 80, `<div style="font-size:64px;transform:scale(${1 + .15 * Math.sin(lt * 14)})">🔥</div>`, pst(lt, T[2] + .3, .25));
    }
    const tE = T[2] + .5;
    h += box(430, 300, 520, 90, `<div style="text-align:center"><span style="display:inline-block;font:1000 54px Cairo;color:${K};background:#ffc83d;border:5px solid ${K};border-radius:16px;padding:0 24px;transform:rotate(-4deg);white-space:nowrap;direction:rtl">كلهم نتا! 😅</span></div>`, pst(lt, tE, .3));
    return { bg: '#fde3d6', tag: '', html: h, pose: lt < T[0] ? 'shrug' : 'stress', mood: 'sad', dizzy: lt > tE };
  };
  // FUN 2: at the beach with a juice, restaurant keeps running
  S.g2 = lt => {
    const id = 'g2'; let h = '';
    const tJ = w(id, 'كتشرب', 1.4) - .15, tR = w(id, 'والريسطو', 3.2) - .2;
    h += box(100, 690, 1060, 400, svg('0 0 760 400', `<path d="M0 30 Q60 0 120 30 T240 30 T360 30 T480 30 T600 30 T720 30 L760 30 V150 H0 Z" fill="#7cc4ef" ${SW(5)}/><path d="M30 80 Q70 60 110 80 M300 100 Q340 80 380 100 M560 70 Q600 50 640 70" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M0 150 Q380 120 760 150 V400 H0 Z" fill="#f6dfa6" ${SW(5)}/>`, 'preserveAspectRatio="none"'));
    h += box(880, 250, 150, 150, `<div style="width:100%;height:100%;transform:rotate(${lt * 30}deg)">${svg('0 0 150 150', `<circle cx="75" cy="75" r="38" fill="#ffd23f" ${SW(5)}/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${75 + Math.cos(a) * 50} ${75 + Math.sin(a) * 50} L${75 + Math.cos(a) * 68} ${75 + Math.sin(a) * 68}" ${SW(6)}/>`; }).join(''))}</div>`, pst(lt, -.05, .3));
    h += box(500, 360, 300, 480, svg('0 0 300 480', `<path d="M150 60 V470" ${SW(8)}/><path d="M10 150 Q150 -20 290 150 Q255 125 220 150 Q185 125 150 150 Q115 125 80 150 Q45 125 10 150 Z" fill="#e0673f" ${SW(6)}/><path d="M80 150 Q110 40 150 22 Q190 40 220 150" fill="none" stroke="#fff" stroke-width="10" opacity=".8"/>`), pst(lt, 0, .35));
    h += box(560, 690, 110, 130, `<div style="font-size:96px;transform:rotate(${Math.sin(lt * 2) * 5}deg)">🍹</div>`, pst(lt, tJ, .3));
    // phone with live notifications
    const N = [['🧾', 'كوموند جديدة'], ['✅', 'طابلة 5 خلّصات'], ['📦', 'الستوك مزيان'], ['📈', 'اليوم: +4,250 DH']];
    let rows = '';
    N.forEach(([e, t], i) => { const a = tJ + .5 + i * .55, k = P(lt, a, .3); if (k > 0) rows += `<div style="display:flex;align-items:center;gap:6px;direction:rtl;background:#f2f5fb;border:3px solid ${K};border-radius:12px;padding:6px 8px;margin-bottom:10px;font:900 21px Cairo;color:#1d2a4d;white-space:nowrap;opacity:${k};transform:translateX(${(1 - eb(k)) * 40}px)"><span style="font-size:24px">${e}</span>${t}</div>`; });
    h += box(750, 380, 250, 420, `<div style="width:100%;height:100%;background:#fff;border:8px solid ${K};border-radius:38px;box-shadow:8px 8px 0 ${K};padding:34px 10px;box-sizing:border-box;transform:rotate(4deg)"><div style="font:900 24px Cairo;color:${GRN};direction:ltr;margin-bottom:12px">● Koprax</div>${rows}</div>`, pst(lt, .3, .35));
    if (lt > tJ + .5) { const ring = Math.max(0, Math.sin(lt * 20)) * P(lt, tJ + .5, .1) * (1 - P(lt, tJ + 2.8, .2)); h += box(960, 330, 70, 70, `<div style="font-size:54px;transform:rotate(${ring * 25}deg)">🔔</div>`); }
    return { bg: '#d6f0fb', tag: '', html: h, pose: lt < tR ? 'hips' : 'thumbs', mood: 'grin', glasses: true };
  };
  window.POSE = S;
})();
