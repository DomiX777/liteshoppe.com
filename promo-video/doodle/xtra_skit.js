// Koprax sketch-comedy reel: Si Mohamed (owner), the sneaky cashier, and the Koprax guy.
(function () {
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), P = (t, a, d) => cl((t - a) / d);
  const eo = x => 1 - Math.pow(1 - x, 3), eb = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const pst = (t, a, d = .3, y = 40) => { const k = P(t, a, d), e = eb(k); return k <= 0 ? 'display:none' : `opacity:${cl(k * 4)};transform:translateY(${(1 - e) * y}px) scale(${lerp(.4, 1, e)})`; };
  const out = (t, a, d = .2) => `opacity:${1 - P(t, a, d)}`;
  const box = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
  const K = '#1d2130', GRN = '#3e9a52', RED = '#d94848';
  const svg = (vb, inner, extra = '') => `<svg viewBox="${vb}" style="width:100%;height:100%;overflow:visible" ${extra}><g filter="url(#boil)">${inner}</g></svg>`;
  const SW = (w = 6) => `stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const WT = {}; (window.SCN || []).forEach(sc => { const m = {}; sc.caps.forEach(c => c[0].forEach(([w, t]) => { if (m[w] === undefined) m[w] = t - sc.lead; })); WT[sc.id] = m; });
  const w = (id, word, d) => (WT[id] && WT[id][word] !== undefined ? WT[id][word] : d);
  const ph = (lt, a, b, html, x, y, wd, ht, y0 = 50) => lt < a || lt > b + .2 ? '' : box(x, y, wd, ht, html, pst(lt, a, .32, y0) + (lt > b ? `;opacity:${1 - P(lt, b, .2)}` : ''));

  // ---------- hatch patterns (added once) ----------
  if (!document.getElementById('skDefs')) {
    const d = document.createElement('div');
    d.innerHTML = `<svg id="skDefs" width="0" height="0" style="position:absolute"><defs>
      ${[['skBeige', '#c79a52'], ['skBlue', '#3d5fa8'], ['skGrey', '#55606e'], ['skWood', '#9a6a3a'], ['skRed', '#8e1f1c']].map(([id, c]) => `<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0 V9" stroke="${c}" stroke-width="2.2" opacity=".55"/></pattern>`).join('')}
    </defs></svg>`;
    document.body.appendChild(d.firstChild);
  }

  // ---------- characters ----------
  const ARMS = {
    stand: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [126, 168], [132, 212]] },
    happy: { la: [[100, 125], [66, 90], [52, 44]], ra: [[100, 125], [134, 90], [148, 44]] },
    cross: { la: [[100, 125], [74, 168], [126, 162]], ra: [[100, 125], [126, 168], [74, 162]] },
    count: { la: [[100, 125], [76, 168], [90, 186]], ra: [[100, 125], [124, 168], [112, 186]] },
    hide: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [126, 160], [150, 190]] },
    grab: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [146, 150], [170, 186]] },
    bonk: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [146, 92], [160, 30]] },
    phone: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [146, 150], [138, 96]] },
    point: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [150, 118], [192, 108]] },
    pointL: { la: [[100, 125], [50, 118], [8, 108]], ra: [[100, 125], [126, 168], [132, 212]] },
    present: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [150, 150], [184, 128]] },
    shrug: { la: [[100, 125], [62, 150], [44, 118]], ra: [[100, 125], [138, 150], [156, 118]] },
    head: { la: [[100, 125], [52, 110], [66, 48]], ra: [[100, 125], [148, 110], [134, 48]] },
    whistle: { la: [[100, 125], [74, 168], [68, 212]], ra: [[100, 125], [126, 160], [150, 190]] },
  };
  const lerpA = (A, B, k) => ({ la: A.la.map((p, i) => [lerp(p[0], B.la[i][0], k), lerp(p[1], B.la[i][1], k)]), ra: A.ra.map((p, i) => [lerp(p[0], B.ra[i][0], k), lerp(p[1], B.ra[i][1], k)]) });
  const pth = pts => 'M' + pts.map(p => p.join(' ')).join(' L');
  const arm = (pts, col) => col ? `<path d="${pth(pts)}" fill="none" stroke="${K}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="${pth(pts)}" fill="none" stroke="${col}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${pth(pts)}" fill="none" ${SW(6)}/>`;
  const hand = p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff" ${SW(4.5)}/>`;
  const KIND = {
    owner: { col: '#ecd3a2', hatch: 'skBeige', robe: true },
    cashier: { col: '#b9c6d3', hatch: 'skGrey' },
    me: { col: '#8eb0ea', hatch: 'skBlue' },
  };
  // o: {kind, arms, arms0, ak, mouth (0..1), mood, eyes, blink, item}
  window.toon = function (o) {
    const k = KIND[o.kind]; const A = o.arms0 ? lerpA(ARMS[o.arms0] || ARMS.stand, ARMS[o.arms] || ARMS.stand, eo(o.ak ?? 1)) : (ARMS[o.arms] || ARMS.stand);
    { const sx = k.robe ? 30 : 25, sy = 122; const L0 = [100 - sx, sy], R0 = [100 + sx, sy];
      const fix = (pts, s0) => { const d = [s0[0] - pts[0][0], s0[1] - pts[0][1]]; return [s0, [pts[1][0] + d[0] * .5, pts[1][1] + d[1] * .5], pts[2]]; };
      A.la = fix(A.la, L0); A.ra = fix(A.ra, R0); }
    const mood = o.mood || 'happy';
    let body = '';
    if (k.robe) body = `<path d="M66 112 Q100 96 134 112 L154 340 L46 340 Z" fill="${k.col}" ${SW(6)}/><path d="M66 112 Q100 96 134 112 L154 340 L46 340 Z" fill="url(#${k.hatch})"/><path d="M100 104 L100 180" ${SW(4)}/><path d="M86 106 Q100 132 114 106" fill="none" ${SW(4)}/>`;
    else body = `<path d="M70 110 Q100 96 130 110 L136 236 L64 236 Z" fill="${k.col}" ${SW(6)}/><path d="M70 110 Q100 96 130 110 L136 236 L64 236 Z" fill="url(#${k.hatch})"/>` +
      (o.kind === 'cashier' ? `<path d="M100 104 L92 120 L100 128 L108 120 Z" fill="${RED}" ${SW(3)}/><rect x="108" y="140" width="22" height="14" rx="2" fill="#fff" ${SW(3)}/>` : `<circle cx="116" cy="140" r="11" fill="#ffc83d" ${SW(3.5)}/><text x="111" y="145" font-size="13" font-weight="900" fill="${K}">K</text>`) +
      `<path d="M84 236 L80 340 M116 236 L120 340" ${SW(7)}/>`;
    const sleeve = k.robe ? k.col : null;
    const behind = (o.arms === 'hide' || o.arms === 'whistle') ? arm(A.ra, sleeve) + hand(A.ra[2]) : '';
    const front = (o.arms === 'hide' || o.arms === 'whistle') ? arm(A.la, sleeve) + hand(A.la[2]) : arm(A.la, sleeve) + arm(A.ra, sleeve) + hand(A.la[2]) + hand(A.ra[2]);
    // face
    const bl = o.blink;
    let eyes;
    const ey = o.eyes || (mood === 'happy' ? 'dot' : mood);
    if (bl || ey === 'sleep') eyes = `<path d="M78 56 Q86 62 94 56 M106 56 Q114 62 122 56" fill="none" ${SW(4.5)}/>`;
    else if (ey === 'joy') eyes = `<path d="M78 58 Q86 46 94 58 M106 58 Q114 46 122 58" fill="none" ${SW(5)}/>`;
    else if (ey === 'shock') eyes = `<circle cx="86" cy="54" r="11" fill="#fff" ${SW(4)}/><circle cx="114" cy="54" r="11" fill="#fff" ${SW(4)}/><circle cx="86" cy="55" r="4" fill="${K}"/><circle cx="114" cy="55" r="4" fill="${K}"/>`;
    else if (ey === 'sly') eyes = `<path d="M78 52 H95 M105 52 H122" ${SW(4.5)}/><circle cx="${o.look === 'r' ? 92 : 82}" cy="56" r="4.5" fill="${K}"/><circle cx="${o.look === 'r' ? 120 : 110}" cy="56" r="4.5" fill="${K}"/>`;
    else if (ey === 'dizzy') eyes = `<path d="M80 48 L92 60 M92 48 L80 60 M108 48 L120 60 M120 48 L108 60" ${SW(4.5)}/>`;
    else eyes = `<circle cx="${87 + (o.look === 'r' ? 4 : o.look === 'l' ? -4 : 0)}" cy="54" r="5.5" fill="${K}"/><circle cx="${113 + (o.look === 'r' ? 4 : o.look === 'l' ? -4 : 0)}" cy="54" r="5.5" fill="${K}"/>`;
    const brows = mood === 'angry' ? `<path d="M76 38 L95 46 M124 38 L105 46" ${SW(5)}/>` : mood === 'sad' ? `<path d="M76 46 L94 39 M124 46 L106 39" ${SW(5)}/>` : mood === 'sus' ? `<path d="M76 42 L95 44 M106 40 L124 34" ${SW(5)}/>` : '';
    const m = o.mouth || 0;
    let mouth;
    if (m > .1) mouth = `<ellipse cx="100" cy="${o.kind === 'owner' ? 82 : 78}" rx="${9 + m * 3}" ry="${3 + m * 11}" fill="${K}"/><ellipse cx="100" cy="${(o.kind === 'owner' ? 82 : 78) + 2 + m * 6}" rx="${5 + m * 2}" ry="${1 + m * 3}" fill="#e66"/>`;
    else if (o.eyes === 'whistle' || o.arms === 'whistle') mouth = `<circle cx="104" cy="80" r="5" fill="none" ${SW(4)}/>`;
    else mouth = mood === 'sad' || mood === 'angry' ? `<path d="M86 84 Q100 72 114 84" fill="none" ${SW(5)}/>` : mood === 'sus' ? `<path d="M88 80 L112 78" ${SW(5)}/>` : `<path d="M84 72 Q100 88 116 72" fill="none" ${SW(5)}/>`;
    let hair = '', extra = '';
    if (o.kind === 'owner') {
      hair = `<path d="M74 30 L79 -2 L121 -2 L126 30 Z" fill="#c9302c" ${SW(5)}/><path d="M74 30 L79 -2 L121 -2 L126 30 Z" fill="url(#skRed)"/><path d="M110 -2 Q130 4 132 30" fill="none" ${SW(3.5)}/><circle cx="132" cy="33" r="4" fill="${K}"/>`;
      extra = `<path d="M100 72 Q86 64 74 74 Q82 80 100 76 Q118 80 126 74 Q114 64 100 72 Z" fill="${K}"/>`;
      if (m > .1) extra = `<path d="M100 70 Q86 62 74 72 Q82 76 100 72 Q118 76 126 72 Q114 62 100 70 Z" fill="${K}"/>`;
    } else if (o.kind === 'cashier') {
      hair = `<path d="M62 52 Q60 18 100 20 Q140 18 138 52 Q130 30 100 34 Q74 32 62 52 Z" fill="#3a2a1e" ${SW(4)}/>`;
      extra = `<path d="M90 70 Q100 66 110 70" fill="none" ${SW(3.5)}/>`;
    } else {
      hair = `<path d="M62 56 L58 30 L72 34 L70 12 L86 24 L92 2 L104 20 L116 2 L120 24 L136 12 L132 34 L144 30 L138 56 Q130 34 100 32 Q72 34 62 56 Z" fill="#1f2b4d" ${SW(4)}/>`;
    }
    const sweat = o.sweat ? `<path d="M142 30 Q150 44 142 52 Q134 44 142 30 Z" fill="#8fd0ff" ${SW(3)}/>` : '';
    const blush = o.blush ? `<ellipse cx="74" cy="72" rx="9" ry="5" fill="#ff9a9a" opacity=".7"/><ellipse cx="126" cy="72" rx="9" ry="5" fill="#ff9a9a" opacity=".7"/>` : '';
    let it = '';
    const H = A.ra[2];
    if (o.item === 'cash') it = `<g transform="rotate(-15 ${H[0]} ${H[1]})"><rect x="${H[0] - 26}" y="${H[1] - 18}" width="52" height="30" rx="4" fill="#9fe0a8" ${SW(4)}/><circle cx="${H[0]}" cy="${H[1] - 3}" r="7" fill="none" ${SW(3)}/></g>`;
    if (o.item === 'cash2') it = `<g transform="rotate(8 100 180)"><rect x="74" y="164" width="54" height="30" rx="4" fill="#9fe0a8" ${SW(4)}/><rect x="80" y="170" width="54" height="30" rx="4" fill="#9fe0a8" ${SW(4)}/><circle cx="107" cy="185" r="7" fill="none" ${SW(3)}/></g>`;
    if (o.item === 'phone') it = `<rect x="${H[0] - 15}" y="${H[1] - 34}" width="30" height="50" rx="6" fill="#fff" ${SW(4.5)}/><rect x="${H[0] - 9}" y="${H[1] - 26}" width="18" height="28" fill="#ffc83d"/>`;
    if (o.item === 'ladle') it = `<path d="M${H[0]} ${H[1] + 14} L${H[0] - 6} ${H[1] - 50}" ${SW(7)}/><ellipse cx="${H[0] - 8}" cy="${H[1] - 64}" rx="18" ry="13" fill="#d8dce3" ${SW(5)}/>`;
    return `<svg viewBox="0 -70 200 420" overflow="visible" style="width:100%;height:100%"><g filter="url(#boil)">
      ${behind}${body}${front}${it}
      <circle cx="100" cy="62" r="38" fill="#fff" ${SW(6)}/>${hair}${blush}${eyes}${brows}${extra}${mouth}${sweat}
    </g></svg>`;
  };

  // ---------- set pieces ----------
  const COUNTER = (x = 140, wd = 800) => box(x, 850, wd, 300, svg(`0 0 ${wd} 300`, `<rect x="6" y="6" width="${wd - 12}" height="34" rx="8" fill="#e9b97d" ${SW(6)}/><rect x="6" y="6" width="${wd - 12}" height="34" rx="8" fill="url(#skWood)"/><rect x="22" y="40" width="${wd - 44}" height="250" fill="#fbf3e4" ${SW(6)}/>` +
    Array.from({ length: Math.floor((wd - 60) / 64) }, (_, i) => { const cx = 62 + i * 64; return `<path d="M${cx} 92 L${cx + 20} 120 L${cx} 148 L${cx - 20} 120 Z" fill="${i % 2 ? '#e0a83a' : '#2f9e8f'}" ${SW(4)}/>`; }).join('') +
    `<path d="M22 176 H${wd - 22} M22 70 H${wd - 22}" ${SW(4)}/><rect x="22" y="176" width="${wd - 44}" height="114" fill="url(#skBeige)" opacity=".5"/>`));
  const SIGN = (txt, lt) => box(300, 250, 480, 120, `<div style="position:relative;width:100%;height:100%"><svg viewBox="0 0 480 120" style="position:absolute;inset:0;overflow:visible"><g filter="url(#boil)"><path d="M140 0 L140 30 M340 0 L340 30" ${SW(5)}/><rect x="40" y="28" width="400" height="84" rx="10" fill="#fff" ${SW(6)}/></g></svg><div style="position:absolute;left:40px;top:28px;width:400px;height:84px;display:flex;align-items:center;justify-content:center;font:900 44px Cairo;color:${K};direction:rtl">${txt}</div></div>`, `transform:rotate(${Math.sin(lt * 1.6) * 1.5}deg);transform-origin:50% 0`);
  const cup = (x, y, lt, ph0 = 0) => box(x, y, 90, 110, svg('0 0 90 110', `<path d="M18 50 L72 50 L66 98 L24 98 Z" fill="#fff" ${SW(5)}/><path d="M72 60 Q88 62 84 76 Q80 86 68 84" fill="none" ${SW(5)}/><ellipse cx="45" cy="50" rx="27" ry="6" fill="#7a4a2a" ${SW(4)}/>` + [0, 1].map(i => { const k = ((lt * .8 + i * .5 + ph0) % 1); return `<path d="M${36 + i * 16} ${40 - k * 30} q-8 -8 0 -16 q8 -8 0 -16" fill="none" stroke="#b9a99a" stroke-width="4" stroke-linecap="round" opacity="${1 - k}"/>`; }).join('')));
  const oldTill = (x, y) => box(x, y, 170, 140, svg('0 0 170 140', `<rect x="20" y="40" width="130" height="90" rx="8" fill="#c7ccd6" ${SW(5)}/><rect x="40" y="10" width="90" height="40" rx="6" fill="#e9edf3" ${SW(5)}/><text x="58" y="38" font-size="22" font-weight="900" fill="${K}">0000</text>` + [0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${36 + c * 26}" y="${58 + r * 22}" width="18" height="14" rx="3" fill="#fff" ${SW(3)}/>`).join('')).join('')));
  const kopraxPOS = (x, y, lt, glow = 0) => box(x, y, 210, 190, svg('0 0 210 190', `<path d="M70 150 L140 150 L150 182 L60 182 Z" fill="#2b2f3a" ${SW(5)}/><path d="M105 120 L105 152" ${SW(9)}/><rect x="10" y="6" width="190" height="124" rx="12" fill="#2b2f3a" ${SW(5)}/><rect x="22" y="16" width="166" height="104" rx="5" fill="#fff"/><rect x="22" y="16" width="166" height="22" fill="#1d2a4d"/><text x="30" y="33" font-size="15" font-weight="900" fill="#fff">Koprax</text><text x="88" y="33" font-size="15" font-weight="900" fill="#ffc83d">POS</text>` + [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${30 + c * 36}" y="${46 + r * 23}" width="28" height="17" rx="4" fill="${['#ffe2a8', '#d4ecd8', '#dbe5fb'][(r + c) % 3]}"/>`).join('')).join('') + `<rect x="142" y="46" width="38" height="44" rx="4" fill="#f2f4f8"/><rect x="142" y="96" width="38" height="18" rx="4" fill="${GRN}"/>`), glow ? `filter:drop-shadow(0 0 ${14 * glow}px #ffd84a)` : '');
  const cloud = (x, y, lt) => box(x, y, 200, 170, svg('0 0 200 170', `<path d="M40 70 Q30 30 70 32 Q84 4 118 18 Q150 6 160 40 Q192 44 180 76 Z" fill="#9aa3b5" ${SW(5)}/>` + [0, 1, 2, 3, 4].map(i => { const k = ((lt * 1.6 + i * .23) % 1); return `<path d="M${56 + i * 26} ${88 + k * 70} l-4 14" stroke="#5aa9ff" stroke-width="5" stroke-linecap="round" opacity="${1 - k}"/>`; }).join('')));
  const bonk = (x, y, k, txt = 'BONK!') => box(x, y, 240, 200, `<div style="position:relative;width:100%;height:100%;transform:scale(${eb(k)}) rotate(-10deg)">${svg('0 0 240 200', `<path d="M120 4 L140 60 L200 30 L170 86 L236 104 L168 122 L196 184 L132 146 L112 196 L96 140 L32 172 L66 114 L4 94 L70 78 L44 22 L104 58 Z" fill="#ffcf3f" ${SW(6)}/><path d="M120 34 L132 74 L170 58 L150 92 L194 104 L148 116 L166 156 L126 132 L112 166 L102 128 L60 148 L84 110 L44 96 L88 86 L72 50 L110 70 Z" fill="#ff8a3d"/>`)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 54px PatrickHand;color:#fff;-webkit-text-stroke:3px ${K};direction:ltr">${txt}</div></div>`);
  const stars = (x, y, lt) => box(x, y, 160, 60, svg('0 0 160 60', [0, 1, 2].map(i => { const a = lt * 5 + i * 2.1; return `<text x="${70 + Math.cos(a) * 60}" y="${30 + Math.sin(a) * 18}" font-size="30" fill="#ffc83d" stroke="${K}" stroke-width="2">★</text>`; }).join('')));
  const qmark = (x, y, t = '?', fs = 90, col = K) => box(x, y, 120, 120, `<div style="font:1000 ${fs}px Cairo;color:${col};-webkit-text-stroke:2px ${K};text-align:center;direction:ltr">${t}</div>`);
  const papers = (x, y, lt) => box(x, y, 220, 170, svg('0 0 220 170', [0, 1, 2].map(i => `<g transform="translate(${20 + i * 56},${10 + (i % 2) * 26}) rotate(${(i - 1) * 14 + Math.sin(lt * 4 + i) * 6} 30 40)"><rect x="0" y="0" width="60" height="78" rx="4" fill="#fff" ${SW(4.5)}/><path d="M10 18 H50 M10 32 H50 M10 46 H40 M10 60 H44" ${SW(3)}/></g>`).join('')));
  const tableSign = (x, y, lt) => box(x, y, 170, 170, svg('0 0 170 170', `<rect x="35" y="10" width="100" height="80" rx="10" fill="#fff" ${SW(5)}/><text x="64" y="72" font-size="60" font-weight="900" fill="${K}">4</text><path d="M85 90 L85 150 M50 150 H120" ${SW(6)}/><circle cx="140" cy="24" r="22" fill="${RED}" ${SW(4)}/><path d="M131 15 L149 33 M149 15 L131 33" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`));
  const stockBox = (x, y) => box(x, y, 170, 160, svg('0 0 170 160', `<path d="M20 50 L85 20 L150 50 L150 130 L85 156 L20 130 Z" fill="#e3b779" ${SW(5)}/><path d="M20 50 L85 78 L150 50 M85 78 L85 156" fill="none" ${SW(5)}/><text x="96" y="128" font-size="54" font-weight="900" fill="${K}">?</text>`));
  const chip = (x, y, html, st, bg = '#fff', fs = 30) => box(x, y, 'auto', 'auto', `<div style="background:${bg};border:4px solid ${K};border-radius:14px;padding:2px 14px;font:900 ${fs}px Cairo;color:${K};white-space:nowrap;direction:rtl;box-shadow:4px 4px 0 ${K}">${html}</div>`, st + ';white-space:nowrap');
  const kBoard = (x, y, lt, k) => box(x, y, 320, 150, `<div style="position:relative;width:100%;height:100%;transform:scale(${eb(k)})">${svg('0 0 320 150', [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${160 + Math.cos(a) * 150} ${75 + Math.sin(a) * 85} L${160 + Math.cos(a) * 180} ${75 + Math.sin(a) * 100}" stroke="#ffc83d" stroke-width="6" stroke-linecap="round" opacity="${.6 + .4 * Math.sin(lt * 8 + i)}"/>`; }).join('') + `<rect x="20" y="16" width="280" height="118" rx="10" fill="#5a7fd6" ${SW(6)}/><rect x="20" y="16" width="280" height="118" rx="10" fill="url(#skBlue)"/>`)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 82px PatrickHand;color:#fff;-webkit-text-stroke:3px ${K};direction:ltr">Koprax</div></div>`);

  // character helper: speaking char mouth from v
  const ch = (x, y, o, st = '', s = 1) => box(x, y, 250 * s, 525 * s, toon(o), st);
  const S = {};

  // characters fixed spots
  const OW = 170, CA = 420, ME = 690, CY = 400;

  S.s01 = (lt, v, T) => {
    const id = 's01'; let h = '';
    h += SIGN('مقهى السي محمد', T);
    h += ch(OW, CY, { kind: 'owner', arms: 'stand', mouth: 0, mood: 'happy', eyes: lt > 1.6 ? 'joy' : 'dot', blink: (T % 3.3) > 3.18 });
    h += ch(CA, CY, { kind: 'cashier', arms: 'count', mood: 'happy', blink: (T % 2.9) > 2.78 });
    h += COUNTER();
    h += oldTill(560, 750);
    [0, 1, 2].forEach(i => { h += box(250 + i * 95, 770, 90, 110, cup(0, 0, T, i * .3).replace(/^<div style="position:absolute;left:0px;top:0px;/, '<div style="position:absolute;left:0;top:0;'), pst(lt, w(id, 'القهوة', .7) + i * .15, .3)); });
    h += box(150, 640, 60, 60, `<div style="font-size:44px;color:#ffc83d">✦</div>`, pst(lt, w(id, 'عامرة', 1.8), .3));
    h += box(480, 380, 120, 60, `<div style="font:400 40px PatrickHand;color:${K};direction:ltr;transform:rotate(-8deg)">mmm!</div>`, pst(lt, w(id, 'عامرة', 1.8) + .1, .3));
    return { bg: '#fde3d6', html: h };
  };
  S.s02 = (lt, v, T) => {
    const id = 's02'; let h = '';
    h += box(820, 230, 140, 140, `<div style="font-size:110px">🌙</div>`, pst(lt, 0, .35));
    h += SIGN('مقهى السي محمد', T);
    const tc = w(id, 'كتحسب', 1.4) - .2;
    h += ch(OW, CY, { kind: 'owner', arms: lt > tc ? 'count' : 'stand', arms0: 'stand', ak: P(lt, tc, .3), item: lt > tc ? 'cash2' : '', mood: 'happy', eyes: 'dot', look: 'r', blink: (T % 3.3) > 3.18 });
    h += ch(CA, CY, { kind: 'cashier', arms: 'whistle', mood: 'happy', eyes: 'sly', look: 'l' });
    for (let i = 0; i < 3; i++) { const k = ((lt * .7 + i * .33) % 1); h += box(600 + i * 30 + Math.sin(lt * 3 + i) * 14, 520 - k * 160, 60, 60, `<div style="font-size:44px;opacity:${1 - k}">🎵</div>`); }
    h += COUNTER();
    h += oldTill(560, 750);
    return { bg: '#dfe3ee', html: h };
  };
  S.s03 = (lt, v, T) => {
    const id = 's03'; let h = '';
    h += box(180, 230, 220, 190, cloud(0, 0, lt).replace('left:0px;top:0px;', 'left:0;top:0;'), pst(lt, -.05, .3));
    h += ch(OW, CY, { kind: 'owner', arms: 'shrug', arms0: 'count', ak: P(lt, 0, .3), mouth: v, mood: 'angry', eyes: 'dot', sweat: true });
    h += ch(CA, CY, { kind: 'cashier', arms: 'hide', item: 'cash', mood: 'sus', eyes: 'sly', look: 'l', sweat: lt > 1 });
    h += box(630, 470, 80, 80, `<div style="font:1000 60px Cairo;color:${RED};direction:ltr">!?</div>`, pst(lt, w(id, 'ناقصة؟!', .8), .25));
    h += COUNTER();
    h += oldTill(560, 750);
    return { bg: '#dfe3ee', html: h };
  };
  S.s04 = (lt, v, T) => {
    const id = 's04'; let h = '';
    const t1 = w(id, 'الكوموندات', .07) - .1, t2 = w(id, 'السرور', 1.17) - .1, t3 = w(id, 'والستوك؟', 3.08) - .1, t4 = w(id, 'حتى', 4.49) - .1;
    h += ch(OW, CY, { kind: 'owner', arms: lt > t4 ? 'head' : 'shrug', arms0: 'shrug', ak: P(lt, t4, .3), mood: 'sad', eyes: lt > t4 ? 'dizzy' : 'dot', sweat: true });
    h += ch(CA, CY, { kind: 'cashier', arms: 'shrug', mood: 'sus', eyes: 'dot', look: 'l' });
    h += ph(lt, t1, 99, papers(0, 0, lt).replace('left:0px;top:0px;', 'left:0;top:0;'), 140, 230, 220, 170);
    h += ph(lt, t2, 99, tableSign(0, 0, lt).replace('left:0px;top:0px;', 'left:0;top:0;'), 450, 220, 170, 170);
    h += ph(lt, t3, 99, stockBox(0, 0).replace('left:0px;top:0px;', 'left:0;top:0;'), 740, 230, 170, 160);
    if (lt > t4) h += stars(220, 400, lt);
    h += COUNTER();
    h += oldTill(560, 750);
    return { bg: '#fde3d6', html: h };
  };
  S.s05 = (lt, v, T) => {
    const id = 's05'; let h = '';
    h += SIGN('مقهى السي محمد', T);
    const k = eo(P(lt, -.15, .5));
    h += ch(OW, CY, { kind: 'owner', arms: 'cross', arms0: 'head', ak: P(lt, 0, .3), mouth: v, mood: 'sus', eyes: 'dot', look: 'r' });
    h += ch(CA, CY, { kind: 'cashier', arms: 'stand', mood: 'sus', eyes: 'dot', look: 'r' });
    h += ch(lerp(1100, ME, k), CY, { kind: 'me', arms: 'stand', mood: 'happy', blink: (T % 3) > 2.88 }, `transform:translateY(${-Math.abs(Math.sin(lt * 12)) * 14 * (1 - k)}px)`);
    h += qmark(240, 290, '?', 100);
    h += COUNTER();
    h += oldTill(560, 750);
    return { bg: '#dff3e1', html: h };
  };
  S.s06 = (lt, v, T) => {
    const id = 's06'; let h = '';
    const tK = w(id, 'كوبراكس.', 3.8) - .15, tT = w(id, 'تحسب', 2.35) - .1;
    if (lt < tK) h += box(0, 0, 1080, 1920, SIGN('مقهى السي محمد', T), lt > tK - .2 ? `opacity:${1 - P(lt, tK - .2, .2)}` : '');
    h += ch(OW, CY, { kind: 'owner', arms: lt > tK ? 'stand' : 'cross', mood: lt > tK ? 'happy' : 'sus', eyes: lt > tK ? 'shock' : 'dot', look: 'r' });
    h += ch(CA, CY, { kind: 'cashier', arms: 'stand', mood: lt > tT ? 'sad' : 'sus', eyes: lt > tT ? 'shock' : 'dot', look: 'r', sweat: lt > tT });
    h += ch(ME, CY, { kind: 'me', arms: lt < tT ? 'present' : lt < tK ? 'pointL' : 'happy', arms0: 'stand', ak: P(lt, 0, .3), mouth: v, mood: 'happy', eyes: lt > tK ? 'joy' : 'dot' });
    if (lt > tK - .1) h += kBoard(560, 220, T, P(lt, tK - .1, .35));
    h += COUNTER();
    if (lt < tT + .2) h += box(560, 750, 170, 140, oldTill(0, 0).replace('left:0px;top:0px;', 'left:0;top:0;'), lt > tT ? `opacity:${1 - P(lt, tT, .2)};transform:scale(${1 - P(lt, tT, .2) * .6})` : '');
    if (lt > tT) h += box(540, 700, 210, 190, kopraxPOS(0, 0, T, 1).replace('left:0px;top:0px;', 'left:0;top:0;'), pst(lt, tT + .1, .35));
    if (lt > tT + .2) ['✦', '✦', '✦'].forEach((s, i) => { h += box([520, 760, 640][i], [700, 690, 640][i], 50, 50, `<div style="font-size:42px;color:#ffc83d;transform:scale(${1 + .3 * Math.sin(T * 7 + i)})">${s}</div>`, pst(lt, tT + .3 + i * .12, .25)); });
    return { bg: '#dff3e1', html: h };
  };
  S.s07 = (lt, v, T) => {
    const id = 's07'; let h = '';
    const tC = w(id, 'الكاشير', 1.39) - .2, tR = w(id, 'وكل', 3.83) - .15;
    h += ch(OW, CY, { kind: 'owner', arms: lt > tR ? 'happy' : 'stand', arms0: 'stand', ak: P(lt, tR, .3), mood: 'happy', eyes: lt > tR ? 'joy' : 'dot', look: 'r', blink: (T % 3.3) > 3.18 });
    h += ch(CA, CY, { kind: 'cashier', arms: 'stand', mood: 'sad', eyes: 'dot', look: 'l' });
    h += ch(ME, CY, { kind: 'me', arms: lt < tR ? 'pointL' : 'present', mouth: v, mood: 'happy' });
    // chef window top-right + ticket flight
    h += box(630, 170, 290, 270, svg('0 0 300 270', `<rect x="6" y="6" width="288" height="258" rx="14" fill="#fff" ${SW(6)}/><path d="M6 62 H294" ${SW(5)}/><text x="90" y="46" font-size="34" font-weight="900" fill="${K}">الكوزينة</text>`) + box(85, 66, 130, 200, `<div style="width:100%;height:100%">${window.person ? person({ hat: true, apron: true, mood: lt > tC + 1.2 ? 'grin' : 'happy', pose: lt > tC + 1.2 ? 'thumbs' : 'stand' }) : ''}</div>`), pst(lt, tC - .3, .3));
    if (lt > tC && lt < tC + 1.3) { const k = eo(P(lt, tC, 1.0)); h += box(lerp(600, 760, k), lerp(720, 330, k) - Math.sin(k * Math.PI) * 120, 60, 76, svg('0 0 60 76', `<rect x="4" y="4" width="52" height="68" rx="4" fill="#fff" ${SW(4)}/><path d="M14 20 H46 M14 32 H46 M14 44 H38" ${SW(3)}/>`), `transform:rotate(${k * 360}deg)`); }
    if (lt > tC + 1.2) h += chip(700, 455, '✓ وصلات', pst(lt, tC + 1.2, .3), '#dff3e1', 28);
    if (lt > tR) ['+25 DH ✓', '+40 DH ✓', '+12 DH ✓'].forEach((t, i) => { h += chip(150, 220 + i * 62, `<span style="color:${GRN};direction:ltr;display:inline-block">${t}</span>`, pst(lt, tR + i * .3, .25), '#fff', 30); });
    h += COUNTER();
    h += kopraxPOS(540, 700, T);
    return { bg: '#dff3e1', html: h };
  };
  S.s08 = (lt, v, T) => {
    const id = 's08'; let h = '';
    const tB = w(id, 'شدّيتك!', .88) - .05;
    const shake = lt > tB && lt < tB + .35 ? Math.sin(lt * 90) * 10 * (1 - P(lt, tB, .35)) : 0;
    // alert phone pops first (lead-in before speech)
    h += ch(OW, CY, { kind: 'owner', arms: lt < tB - .25 ? 'phone' : 'bonk', arms0: 'phone', ak: P(lt, tB - .25, .2), item: lt < tB - .25 ? 'phone' : 'ladle', mouth: v, mood: 'angry', eyes: 'dot', look: 'r' });
    h += ch(CA, CY, { kind: 'cashier', arms: 'grab', item: 'cash', mood: lt > tB ? 'sad' : 'sus', eyes: lt > tB ? 'dizzy' : 'sly', look: 'r', sweat: true }, `transform:translateX(${shake}px)`);
    h += ch(ME, CY, { kind: 'me', arms: 'stand', mood: 'happy', eyes: lt > tB ? 'shock' : 'dot', look: 'l' });
    h += chip(150, 250, '🚨 الكيصة: ‎-50 DH', pst(lt, -.1, .3), '#ffe1e1', 32);
    if (lt > tB) { h += bonk(470, 300, P(lt, tB, .25)); h += stars(470, 470, lt); }
    h += COUNTER();
    h += kopraxPOS(540, 700, T);
    return { bg: '#ebe1fb', html: h };
  };
  S.s09 = (lt, v, T) => {
    const id = 's09'; let h = '';
    const tS = w(id, 'المبيعات،', 1.77) - .1, tK = w(id, 'الستوك،', 2.81) - .1, tW = w(id, 'والخدّامة…', 3.59) - .1, tH = w(id, 'حتى', 4.56) - .1;
    // home: sofa + lamp, owner relaxed with phone
    h += box(120, 700, 520, 330, svg('0 0 520 330', `<rect x="20" y="80" width="480" height="160" rx="40" fill="#e0673f" ${SW(6)}/><rect x="60" y="150" width="400" height="110" rx="24" fill="#f08a5d" ${SW(6)}/><path d="M60 260 L50 320 M460 260 L470 320" ${SW(8)}/>`));
    h += ch(240, 470, { kind: 'owner', arms: 'phone', item: 'phone', mood: 'happy', eyes: lt > tH ? 'joy' : 'dot', look: 'r', blush: lt > tH, blink: (T % 3.3) > 3.18 }, '', .95);
    h += box(560, 300, 380, 560, `<div style="width:100%;height:100%;background:#fff;border:8px solid ${K};border-radius:46px;box-shadow:8px 8px 0 ${K};padding:40px 20px;box-sizing:border-box;direction:rtl;font-family:Cairo">
      <div style="font:900 30px Cairo;color:${GRN};direction:ltr;text-align:left;margin-bottom:14px">● Koprax</div>
      ${[[tS, '💰', 'المبيعات', '4,250 DH'], [tK, '📦', 'الستوك', 'مزيان ✓'], [tW, '👥', 'الخدّامة', '5 / 5']].map(([a, e, l, val]) => { const kk = P(lt, a, .3); return kk <= 0 ? '' : `<div style="display:flex;justify-content:space-between;align-items:center;background:#f2f5fb;border:4px solid ${K};border-radius:16px;padding:10px 14px;margin-bottom:14px;opacity:${kk};transform:translateX(${(1 - eb(kk)) * 50}px)"><span style="font:900 28px Cairo;color:#1d2a4d;white-space:nowrap">${e} ${l}</span><span style="font:1000 28px Cairo;color:#1d2a4d;direction:ltr;white-space:nowrap">${val}</span></div>`; }).join('')}
      <div style="display:flex;gap:10px;align-items:flex-end;height:120px;margin-top:8px;direction:ltr">${[50, 80, 60, 100, 120].map((hh, i) => `<div style="flex:1;height:${hh * eo(P(lt, .3 + i * .1, .5))}px;background:#8fd19e;border:4px solid ${K};border-radius:6px"></div>`).join('')}</div></div>`, pst(lt, 0, .35));
    if (lt > tH) { for (let i = 0; i < 4; i++) { const k = ((lt * .8 + i * .25) % 1); h += box(170 + i * 70, 300 + k * 220, 50, 50, `<div style="width:46px;height:46px;border-radius:50%;background:#ffc83d;border:4px solid ${K};display:flex;align-items:center;justify-content:center;font:900 16px Cairo;opacity:${1 - k * .6}">DH</div>`); } h += box(250, 360, 120, 80, `<div style="font:400 50px PatrickHand;color:${K};direction:ltr">z z z</div>`, pst(lt, tH + .5, .3)); }
    return { bg: '#fff1c7', html: h };
  };
  S.s10 = (lt, v, T) => {
    let h = '';
    h += box(140, 250, 800, 170, `<div style="font:400 140px PatrickHand;color:${K};text-align:center;line-height:1;direction:ltr">Koprax <span style="color:#5a7fd6">POS</span></div><div style="height:9px;background:#5a7fd6;border-radius:5px;width:${70 * eo(P(lt, .3, .5))}%;margin:6px auto 0"></div>`, pst(lt, 0, .35, 30));
    h += ch(200, 470, { kind: 'owner', arms: 'happy', mood: 'happy', eyes: 'joy' }, `transform:translateY(${-Math.abs(Math.sin(T * 5)) * 14}px)`);
    h += ch(620, 470, { kind: 'me', arms: lt < 1 ? 'present' : 'happy', mouth: v, mood: 'happy', eyes: lt > 3.4 ? 'joy' : 'dot' }, `transform:translateY(${-Math.abs(Math.sin(T * 5 + 1)) * 14}px)`);
    h += kopraxPOS(435, 640, T, .6);
    h += box(240, 1060, 600, 110, `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:16px;background:#25b864;border:6px solid ${K};border-radius:60px;box-shadow:0 8px 0 ${K};font:1000 50px Cairo;color:#fff;direction:rtl;transform:scale(${1 + .04 * Math.sin(T * 6)})">📞 تواصل معانا دابا</div>`, pst(lt, 1.2, .35, 30));
    ['✦', '✦', '✦'].forEach((s, i) => { h += box([170, 900, 560][i], [430, 470, 610][i], 50, 50, `<div style="font-size:46px;color:#ffc83d;transform:scale(${1 + .3 * Math.sin(T * 6 + i)})">${s}</div>`, pst(lt, .5 + i * .2, .3)); });
    return { bg: '#fff1c7', html: h, noScale: true };
  };
  window.SKIT = S;
})();
