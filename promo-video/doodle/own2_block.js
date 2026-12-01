// ---- items (right side x 430..1060, y 300..1200) ----
const pp = (id, o, x, y, w = 170) => add(id, person(o), x, y, w, w * 380 / 200);
card('restaurant', 'restaurant.png', 450, 380, 600, 720);
pp('c_wave', { pose: 'wave' }, 830, 760, 150);
// problem
pp('pr_cust1', { pose: 'angry', mood: 'sad', angryBrows: true }, 440, 720, 150);
pp('pr_cust2', { pose: 'shrug', mood: 'sad' }, 610, 720, 150);
pp('pr_waiter', { pose: 'stressed', mood: 'sad', sweat: true, apron: true }, 820, 690, 170);
add('pr_b1', `<div class="bubble" style="font-size:38px">⏳ ...!</div>`, 440, 600, 190, 80);
add('pr_b2', `<div class="bubble" style="font-size:38px">🍔 ?</div>`, 610, 600, 160, 80);
icon('p_paper', 'paper', 470, 340, 120); icon('p_table', 'table', 620, 340, 120); icon('p_chef', 'chef', 770, 340, 120); icon('p_clock', 'clock', 920, 340, 120);
icon('x1', 'x', 500, 370, 70); icon('x2', 'x', 650, 370, 70); icon('x3', 'x', 800, 370, 70); icon('x4', 'x', 950, 370, 70);
card('pile', 'prop_pile.png', 470, 500, 420, 290);
pp('pr_tired', { pose: 'stressed', mood: 'sad', sweat: true, apron: true }, 870, 760, 160);
// logo moment
pp('h1', { pose: 'happy', mood: 'grin' }, 470, 830, 140); pp('h2', { pose: 'happy', mood: 'grin', apron: true }, 640, 830, 140); pp('h3', { pose: 'happy', mood: 'grin', hat: true }, 810, 830, 140);
// QR
card('qtable', 'prop_table.png', 450, 360, 600, 380);
pp('q_cust', { pose: 'phone', item: 'phone', sit: true }, 470, 790, 190);
icon('q1', 'qr', 900, 780, 130);
card('qscan', 'prop_qrphones.png', 450, 360, 600, 330);
icon('q2', 'menu', 700, 800, 130); icon('q3', 'check', 870, 800, 130);
add('noapp', `<div class="ic" style="border-radius:28px"><svg viewBox="0 0 100 100"><g filter="url(#boil)">${ICON.noapp}</g></svg></div>`, 880, 980, 140, 140);
bub('sent', '✓ Order sent!', 660, 720, 340);
// kitchen
pp('k_cust', { pose: 'phone', item: 'phone' }, 440, 760, 160);
card('kitchen', 'prop_kitchen.png', 620, 330, 430, 330);
pp('k_chef', { pose: 'thumbs', hat: true, mood: 'grin' }, 860, 700, 170);
icon('k_bell', 'bell', 640, 700, 120);
add('kline', `<svg viewBox="0 0 1080 1920" style="width:100%;height:100%" overflow="visible"><path id="kpath" d="M540 790 Q560 660 700 640" fill="none" stroke="${NAVY}" stroke-width="7" stroke-dasharray="18 14" stroke-linecap="round"/><circle id="kdot" r="15" fill="${YEL}" stroke="${NAVY}" stroke-width="5"/></svg>`, 0, 0, 1080, 1920);
IT.kline.style.transformOrigin = '0 0';
// waiter
const TB = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'];
TB.forEach((n, i) => add('t' + i, `<div class="card" style="width:100%;height:100%;font-weight:1000;font-size:44px;padding:0">${n}</div>`, 470 + (i % 3) * 195, 340 + Math.floor(i / 3) * 130, 160, 105));
pp('w_waiter', { pose: 'tablet', item: 'tablet', apron: true }, 460, 640, 200);
card('w_receipt', 'prop_receipt.png', 700, 640, 300, 240);
pp('w_cust', { pose: 'thumbs', item: 'cash' }, 880, 820, 150);
// dashboard
card('rev', 'prop_revenue.png', 480, 340, 300, 310);
icon('d_chart', 'chart', 830, 360, 140); icon('d_menu', 'menu', 830, 520, 140);
icon('d_users', 'users', 480, 700, 130); icon('d_gear', 'gear', 640, 700, 130); icon('d_stock', 'tablet', 800, 700, 130);
bub('all', '📱 تطبيق كتشوف فيه كلشي', 450, 880, 580, 1);
pp('d_rel', { pose: 'thumbs', mood: 'grin', shirt: '#9fc0ff' }, 880, 820, 150);
// converge
const ALL = ['qr', 'pos', 'chef', 'table', 'users', 'chart', 'receipt', 'phone'];
ALL.forEach((n, i) => icon('a' + i, n, 0, 0, 130));
// final
add('logo', `<svg viewBox="0 0 520 360" style="width:100%;height:100%" overflow="visible"><g filter="url(#boil)">
  <path id="lg1" d="M150 120 Q260 10 370 120 Z" fill="none" stroke="${NAVY}" stroke-width="10" stroke-linejoin="round"/>
  <path id="lg1f" d="M150 120 Q260 10 370 120 Z" fill="${YEL}" opacity="0"/>
  <circle id="lg2" cx="260" cy="48" r="13" fill="${YEL}" stroke="${NAVY}" stroke-width="8"/>
  <path id="lg3" d="M120 126 L400 126" stroke="${NAVY}" stroke-width="12" stroke-linecap="round"/>
  <text id="lgt" x="260" y="258" text-anchor="middle" font-family="Cairo" font-weight="1000" font-size="150" fill="${NAVY}" letter-spacing="6">POS</text>
  <path id="lg5" d="M90 300 Q260 278 430 296" fill="none" stroke="${YEL}" stroke-width="14" stroke-linecap="round"/>
  <text id="lgb" x="260" y="352" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="42" fill="#5b6c96" letter-spacing="8">by COBRAX</text></g></svg>`, 490, 330, 520, 360);
add('tag', `<div style="text-align:center;font-weight:900;font-size:56px;color:${NAVY};direction:ltr;line-height:1.2">Your Restaurant,<br>One System.</div>`, 450, 730, 600, 150);
const FEAT = ['📱 QR Menu', '🍳 Kitchen', '🧾 Waiter', '📊 Dashboard'];
FEAT.forEach((f, i) => add('f' + i, `<div class="bubble" style="font-size:36px">${f}</div>`, 460 + (i % 2) * 300, 900 + Math.floor(i / 2) * 100, 290, 80));
add('wa', `<div style="width:100%;height:100%;border-radius:60px;background:#25d366;border:6px solid ${NAVY};box-shadow:7px 7px 0 ${NAVY};display:flex;align-items:center;justify-content:center;gap:14px;font-weight:900;font-size:40px;color:#fff;white-space:nowrap;direction:rtl"><svg viewBox="0 0 24 24" style="width:48px;height:48px;flex:none"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>راسلنا فالواتساب</div>`, 470, 1110, 560, 110);
const CONF = []; const cc = ['#ffd25a', '#5b8cff', '#ff7a7a', '#5fcf86', '#b28bff'];
for (let i = 0; i < 50; i++) { const d = document.createElement('div'); d.className = 'conf'; d.style.background = cc[i % 5]; $('#confs').append(d); CONF.push({ el: d, a: -Math.PI / 2 + (Math.random() - .5) * 2.6, v: 800 + Math.random() * 700, r: Math.random() * 720, s: .6 + Math.random() * .7 }); }
function confetti(t, ox, oy) { CONF.forEach(c => { if (t < 0 || t > 1.8) return; c.el.style.display = 'block'; const x = ox + Math.cos(c.a) * c.v * t, y = oy + Math.sin(c.a) * c.v * t + 1300 * t * t; c.el.style.transform = `translate(${x}px,${y}px) rotate(${c.r * t}deg) scale(${c.s})`; c.el.style.opacity = 1 - P(t, 1.2, .6); }); }

function pop(id, t, a, d = .3, o = {}) {
  const el = IT[id], k = P(t, a, d); if (k <= 0) return; el.style.display = 'block';
  const e = eb(k), sq = Math.sin(k * Math.PI) * .14;
  el.style.transform = `translate(${(o.x || 0) * (1 - e)}px,${(o.y ?? 50) * (1 - e)}px) scale(${lerp(o.s ?? .2, 1, e) * (1 + sq)},${lerp(o.s ?? .2, 1, e) * (1 - sq)}) rotate(${(o.r ?? 10) * (1 - e)}deg)`; el.style.opacity = cl(k * 4);
}
function out(id, t, a, d = .18) { const el = IT[id]; if (el.style.display !== 'block') return; const k = P(t, a, d); if (k <= 0) return; el.style.opacity = 1 - k; el.style.transform = `scale(${1 - .4 * k})`; if (k >= 1) el.style.display = 'none'; }
const bob = (id, t, a = 6, s = 2.2) => { IT[id].style.translate = `0 ${Math.sin(t * s + id.length) * a}px`; };
const hop = (id, t, a = 14, s = 7) => { IT[id].style.translate = `0 ${-Math.abs(Math.sin(t * s + id.length)) * a}px`; };
const wob = (id, t, a = 4, s = 5) => { IT[id].style.rotate = `${Math.sin(t * s + id.length) * a}deg`; };
function walk(id, t, a, from, d = .5) { const el = IT[id], k = P(t, a, d); if (k <= 0) return; el.style.display = 'block'; el.style.opacity = 1; el.style.transform = `translateX(${from * (1 - eo(k))}px)`; el.style.translate = `0 ${-Math.abs(Math.sin(t * 16)) * 8 * (k < 1 ? 1 : 0)}px`; }
function seq(ids, t, a, gap = .09, o) { ids.forEach((id, i) => { pop(id, t, a + i * gap, .28, o); bob(id, t, 5); }); }
function drawLogo(t, a, x, y, sc) {
  const lg = IT.logo; if (t < a) return; lg.style.display = 'block'; lg.style.opacity = 1; lg.style.left = x + 'px'; lg.style.top = y + 'px';
  lg.style.transform = `scale(${lerp(.4, 1, eb(P(t, a, .35))) * sc})`;
  const d = (id, st, dur) => { const p = document.getElementById(id); const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L * (1 - eio(P(t, st, dur))); };
  d('lg1', a + .05, .35); d('lg3', a + .3, .2); d('lg5', a + .8, .3);
  document.getElementById('lg1f').setAttribute('opacity', P(t, a + .35, .2)); document.getElementById('lg2').style.opacity = P(t, a + .3, .1);
  document.getElementById('lgt').style.clipPath = `inset(0 ${(1 - eo(P(t, a + .4, .4))) * 100}% 0 0)`;
  document.getElementById('lgb').style.opacity = P(t, a + .9, .3);
}
function scene(t) {
  if (t < 1.4) { pop('restaurant', t, .2, .3, { y: 80 }); bob('restaurant', t, 3, 1.6); }
  else if (t < 6.1) {
    seq(['p_paper', 'p_table', 'p_chef', 'p_clock'], t, 2.2, .45);
    ['x1', 'x2', 'x3', 'x4'].forEach((id, i) => pop(id, t, 2.5 + i * .45, .2, { s: .1, r: 0 }));
    walk('pr_cust1', t, 1.5, 300, .4); if (t > 1.9) wob('pr_cust1', t, 3, 8);
    walk('pr_cust2', t, 1.65, 300, .4); if (t > 2.05) wob('pr_cust2', t, 3, 6);
    pop('pr_waiter', t, 1.8, .28); if (t > 2.1) { hop('pr_waiter', t, 10, 9); wob('pr_waiter', t, 5, 9); }
    pop('pr_b1', t, 3.0, .25, { y: 20 }); bob('pr_b1', t, 4, 3); pop('pr_b2', t, 3.4, .25, { y: 20 }); bob('pr_b2', t, 4, 3);
  }
  else if (t < 8.6) { pop('pile', t, 6.15, .3, { y: 90 }); IT.pile && t > 6.15 && wob('pile', t, 1.5, 9); pop('pr_tired', t, 6.35, .28); if (t > 6.6) wob('pr_tired', t, 4, 7); }
  else if (t < 12.1) { drawLogo(t, 8.75, 490, 360, .95); confetti(t - 8.8, 760, 600); ['h1', 'h2', 'h3'].forEach((id, i) => { pop(id, t, 9.1 + i * .12, .28); if (t > 9.4) hop(id, t, 26, 8); }); if (t > 11.85) IT.logo.style.opacity = 1 - P(t, 11.85, .2); }
  else if (t < 20.8) {
    if (t < 15.6) { pop('qtable', t, 12.25, .3, { y: 70 }); walk('q_cust', t, 12.5, 400, .45); pop('q1', t, 13.6, .28); bob('q1', t); }
    else { pop('qscan', t, 15.65, .3, { y: 70 }); bob('qscan', t, 4); IT.q_cust.style.display = 'block'; IT.q_cust.style.opacity = 1;
      if (t < 17.8) { pop('q2', t, 15.9, .28); bob('q2', t); } else { pop('q3', t, 17.85, .28); bob('q3', t); }
      pop('sent', t, 17.95, .28, { y: 30, s: .3 }); if (t > 19.1) out('sent', t, 19.1); pop('noapp', t, 19.2, .3, { s: .1 }); bob('noapp', t, 6); }
  }
  else if (t < 28.5) {
    pop('k_cust', t, 21.0, .28); pop('kitchen', t, 21.15, .3, { y: 60 }); bob('kitchen', t, 4);
    const L = IT.kline; if (t > 21.5) { L.style.display = 'block'; L.style.transform = 'none'; L.style.opacity = 1; const p = document.getElementById('kpath'); const len = p.getTotalLength(); p.style.strokeDashoffset = -t * 90;
      const kk = P(t, 21.6, .8); const pt = p.getPointAtLength(len * kk); const dt = document.getElementById('kdot'); dt.setAttribute('cx', pt.x); dt.setAttribute('cy', pt.y); dt.style.opacity = kk < 1 ? 1 : 0; }
    pop('k_bell', t, 22.4, .25, { s: .1 }); if (t > 22.4) IT.k_bell.style.rotate = `${Math.sin(t * 22) * 12 * Math.max(0, 1 - (t - 22.4))}deg`;
    pop('k_chef', t, 22.7, .3); if (t > 23) hop('k_chef', t, 12, 5);
  }
  else if (t < 36.95) {
    TB.forEach((n, i) => { pop('t' + i, t, 28.7 + i * .08, .25); bob('t' + i, t, 4); });
    if (t > 31.95) { const k = Math.sin(P(t, 31.95, .3) * Math.PI); IT.t1.firstChild.style.background = YEL; IT.t1.style.scale = 1 + .15 * k; }
    pop('w_waiter', t, 29.3, .3); if (t > 29.6) bob('w_waiter', t, 4, 3);
    pop('w_receipt', t, 33.7, .3, { y: -60, r: -14 }); wob('w_receipt', t, 2, 2);
    walk('w_cust', t, 34.3, 300, .4); if (t > 34.7) hop('w_cust', t, 10, 6);
  }
  else if (t < 46.5) {
    pop('rev', t, 37.2, .3, { y: 60 }); bob('rev', t, 5);
    seq(['d_chart', 'd_menu'], t, 38.0, .2);
    if (t > 41.45) { seq(['d_users', 'd_gear', 'd_stock'], t, 41.55, .15); pop('all', t, 43.8, .3, { y: 30, s: .3 }); bob('all', t, 4); pop('d_rel', t, 44.3, .3); if (t > 44.6) hop('d_rel', t, 12, 6); }
  }
  else if (t < 49.0) {
    const n = ALL.length;
    ALL.forEach((nm, i) => { const el = IT['a' + i], ang = i / n * Math.PI * 2 - Math.PI / 2; const kIn = eb(P(t, 46.6 + i * .06, .3)), kC = eio(P(t, 48.2, .5));
      el.style.display = 'block'; el.style.opacity = cl(kIn * 3) * (1 - P(t, 48.6, .15));
      const cx = 745 + Math.cos(ang) * 250 * (1 - kC), cy = 700 + Math.sin(ang) * 330 * (1 - kC);
      el.style.left = (cx - 65) + 'px'; el.style.top = (cy - 65) + 'px'; el.style.transform = `scale(${lerp(.2, 1, kIn) * (1 - .7 * kC)}) rotate(${Math.sin(t * 4 + i) * 6}deg)`; });
  }
  else {
    drawLogo(t, 49.0, 490, 330, .95); if (t > 50) IT.logo.style.translate = `0 ${Math.sin(t * 2) * 5}px`;
    confetti(t - 49.05, 750, 560);
    pop('tag', t, 49.9, .3, { y: 30, s: .4 });
    FEAT.forEach((f, i) => { pop('f' + i, t, 50.9 + i * .15, .28); bob('f' + i, t, 4); });
    pop('wa', t, 52.6, .35, { y: 60, s: .3 }); if (t > 53) IT.wa.style.scale = 1 + .05 * Math.sin((t - 53) * 6);
  }
}
