// Scenes for the Koprax POS (regular POS + waiter tablet) video. Each scene: lt = seconds from voice start.
(function () {
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), P = (t, a, d) => cl((t - a) / d);
  const eo = x => 1 - Math.pow(1 - x, 3), eb = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const pst = (t, a, d = .3, y = 40) => { const k = P(t, a, d), e = eb(k); return k <= 0 ? 'display:none' : `opacity:${cl(k * 4)};transform:translateY(${(1 - e) * y}px) scale(${lerp(.3, 1, e)})`; };
  const box = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
  const chip = (x, y, txt, t, a, bg = '#fff', col = '#1d2a4d', fs = 34, rtl = 1) => box(x, y, 'auto', 'auto', `<div class="bubble" style="font-size:${fs}px;background:${bg};color:${col};${rtl ? 'direction:rtl' : 'direction:ltr'}">${txt}</div>`, pst(t, a) + ';white-space:nowrap');
  const K = '#1b1f2e';
  const card = (inner, st = '') => `<div style="width:100%;height:100%;background:#fff;border:6px solid ${K};border-radius:34px;box-shadow:8px 8px 0 ${K};overflow:hidden;${st}">${inner}</div>`;
  const big = (x, y, e, t, a, fs = 150, extra = '') => box(x, y, fs * 1.2, fs * 1.2, `<div style="font-size:${fs}px;text-align:center;${extra}">${e}</div>`, pst(t, a, .3, 50));
  const S = {};

  // 1. hook: messy paper order
  S.s01 = lt => {
    let h = '';
    const scrib = [0, 1, 2, 3, 4].map(i => `<path d="M30 ${70 + i * 62} ${Array.from({ length: 9 }, (_, j) => `Q${45 + j * 40} ${40 + i * 62 + ((i * 7 + j * 13) % 5) * 12} ${65 + j * 40} ${70 + i * 62 + ((i + j) % 3) * 8}`).join(' ')}" fill="none" stroke="#2c4a9c" stroke-width="5" stroke-linecap="round"/>`).join('');
    h += box(470, 330, 420, 420, `<div style="width:100%;height:100%;background:#fffdf3;border:6px solid ${K};box-shadow:8px 8px 0 ${K};transform:rotate(${-5 + Math.sin(lt * 3) * 1.5}deg)"><svg viewBox="0 0 420 400" style="width:100%;height:100%">${scrib}</svg></div>`, pst(lt, -.1, .3, 60));
    h += chip(560, 280, '📝 الكوموند', lt, 0, '#fff', '#1d2a4d', 32);
    if (lt > 2.5) h += box(820, 520, 220, 220, `<div style="font-size:140px;text-align:center;transform:rotate(${Math.sin(lt * 5) * 10}deg)">🔍</div>`, pst(lt, 2.5, .3));
    h += chip(500, 790, '👨‍🍳 🗺️ ؟؟؟ خريطة الكنز', lt, 3.4, '#fff1c7', '#1d2a4d', 34);
    if (lt > 5.4) { const sw = P(lt, 6.0, .3); h += chip(480, 900, `🍲 طاجين ← ${sw > .5 ? '🌮 طاكوس!' : '…'}`, lt, 5.4, '#fde0e0', '#d94848', 36); }
    h += chip(560, 1010, '☕ ← 🍋 عصير ليمون؟!', lt, 7.3, '#fde0e0', '#d94848', 36);
    return { bg: '#fff1c7', tag: '😵 Before', html: h, pose: lt < 2.5 ? 'present' : lt < 5.4 ? 'think' : 'shrug', mood: lt > 5.4 ? 'sad' : 'happy' };
  };
  // 2. cash count at night, the cat
  S.s02 = lt => {
    let h = '';
    const v = Math.round(lerp(0, 200, eo(P(lt, 1.0, 1.0))));
    h += box(470, 330, 520, 330, card(`<div style="padding:24px;text-align:center"><div style="font:900 34px Cairo;color:#8a93a6">🌙 الحساب ديال الكيصة</div><div style="font:1000 100px Cairo;color:#e5484d;direction:ltr;transform:scale(${1 + .05 * Math.sin(lt * 14)})">−${v} DH</div><div style="font:800 28px Cairo;color:#8a93a6">🧾 ≠ 💵</div></div>`), pst(lt, -.1, .3, 60));
    h += chip(560, 720, '🤔 شكون خداهم؟', lt, 3.5, '#fff', '#1d2a4d', 40);
    if (lt > 5.0) { const k = eo(P(lt, 5.0, .6)); h += box(lerp(1100, 700, k), 820, 260, 260, `<div style="font-size:190px;transform:rotate(${Math.sin(lt * 6) * 6}deg)">🐈</div>`, ''); }
    h += chip(480, 1110, '😼 ما شافش والو!', lt, 6.2, '#ffc83d', '#1d2a4d', 38);
    return { bg: '#fde0e0', tag: '🌙 آخر النهار', html: h, pose: lt < 3.5 ? 'stress' : lt < 5.2 ? 'shrug' : 'point', mood: 'sad' };
  };
  // 3. reveal
  S.s03 = lt => {
    let h = '';
    if (lt < 1.9) h += box(560, 380, 420, 300, `<div style="font:1000 110px Cairo;color:#d94848;text-align:center;border:10px solid #d94848;border-radius:30px;transform:rotate(-8deg) scale(${lerp(1.6, 1, eo(P(lt, 0, .25)))});background:#fff">✋ باراكا!</div>`, pst(lt, -.05, .2, 0));
    else {
      h += box(520, 360, 480, 380, `<div style="text-align:center;transform:scale(${lerp(.5, 1, eb(P(lt, 1.9, .4)))})"><div style="font-size:120px">🍽️</div><div style="font:1000 140px Cairo;color:#1d2a4d;line-height:1;letter-spacing:6px">POS</div><div style="font:900 40px Cairo;color:#5b6c96;letter-spacing:8px">by KOPRAX</div></div>`, '');
      for (let i = 0; i < 14; i++) { const k = P(lt, 2.0 + (i % 5) * .05, 1.4); if (k > 0) h += box(760 + Math.cos(i * 1.7) * 380 * k, 560 + Math.sin(i * 1.7) * 380 * k + k * k * 200, 30, 30, '', `background:${['#ffc83d', '#5fcf86', '#5a7fd6', '#e0673f'][i % 4]};border-radius:6px;transform:rotate(${i * 40 + k * 300}deg);opacity:${1 - k}`); }
    }
    return { bg: '#d3f0e2', tag: '✨ الحل', html: h, pose: lt < 1.9 ? 'point' : 'cheer', mood: 'happy' };
  };
  // 4. main: cashier POS screen -> kitchen
  S.s04 = lt => {
    let h = '';
    const P2 = [['🍲', 'Tajine', .5], ['☕', 'Café', .9], ['🥗', 'Salade', 1.3], ['🍔', 'Burger', 9], ['🥤', 'Jus', 9], ['🍰', 'Dessert', 9]];
    h += box(460, 290, 600, 430, `<div style="width:100%;height:100%;background:${K};border-radius:26px;padding:14px;box-shadow:8px 8px 0 #0004"><div style="width:100%;height:100%;background:#fff;border-radius:16px;padding:14px;direction:ltr;display:flex;gap:12px">
      <div style="flex:1.4;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${P2.map(([e, n, a]) => `<div style="border:3px solid ${K};border-radius:12px;text-align:center;font:800 18px Cairo;padding:6px 2px;background:${lt > a && lt < a + .35 ? '#ffc83d' : '#f6f7fb'}"><div style="font-size:34px">${e}</div>${n}</div>`).join('')}</div>
      <div style="flex:1;border-left:3px dashed #c8cede;padding-left:10px;font:800 18px Cairo;color:#1d2a4d">🧾 Table 3${P2.filter(p => lt > p[2]).map(p => `<div style="margin-top:6px">${p[0]} ${p[1]}</div>`).join('')}
      <div style="margin-top:10px;text-align:center;color:#fff;border-radius:10px;padding:6px;background:${lt > 2.1 ? '#3e9a52' : '#e0673f'}">${lt > 2.1 ? '✓ Cuisine' : '🍳 Envoyer'}</div></div></div></div>`, pst(lt, -.1, .3, 60));
    h += chip(470, 240, '🧑‍💼 الكاشير', lt, 0, '#fff', '#1d2a4d', 30);
    if (lt > 2.2) { const k = P(lt, 2.2, 1.2); h += box(lerp(720, 760, k), lerp(730, 770, k), 60, 60, `<div style="font-size:54px">⚡</div>`, `opacity:${1 - k * .3}`); }
    h += box(560, 790, 440, 260, `<div style="width:100%;height:100%;background:#1f2f5c;border:6px solid ${K};border-radius:20px;box-shadow:8px 8px 0 ${K};padding:16px;direction:ltr;color:#fff">
      <div style="font:900 26px Cairo;color:#ffc83d">🍳 CUISINE · #12 NEW</div><div style="font:800 26px Cairo;margin-top:8px">T3 · 🍲 Tajine · ☕ · 🥗</div><div style="font:800 24px Cairo;color:#5fcf86;margin-top:8px">⏱ 00:0${Math.max(0, Math.floor(lt - 3.0))}</div></div>`, pst(lt, 3.0, .3, 40));
    ['❌ ورقة', '❌ خط خايب', '❌ غلط'].forEach((s, i) => { h += chip(470 + i * 200, 1100, s, lt, 6.2 + i * .9, '#fff', '#d94848', 32); });
    return { bg: '#dde7fb', tag: '🧾 Caisse ➜ 🍳 Cuisine', html: h, pose: lt < 3 ? 'present' : lt < 6 ? 'pointUp' : 'thumbs', mood: 'happy' };
  };
  // 4b. optional waiter tablet -> kitchen screen
  S.s04b = lt => {
    let h = '';
    const items = [['🍲', 'Tajine poulet', .7], ['☕', '2 × Café', 1.1], ['🥗', 'Salade', 1.5]];
    h += box(460, 300, 600, 400, `<div style="width:100%;height:100%;background:${K};border-radius:36px;padding:16px;box-shadow:8px 8px 0 #0004"><div style="width:100%;height:100%;background:#fff;border-radius:22px;padding:16px 20px;direction:ltr">
      <div style="font:900 28px Cairo;color:#5a7fd6">🧑‍🍳 Table 5 · Serveur: Yassine</div>
      ${items.map(([e, n, a]) => lt > a ? `<div style="display:flex;align-items:center;gap:12px;margin-top:10px;font:800 28px Cairo;color:#1d2a4d;border-bottom:2px dashed #c8cede;padding-bottom:6px"><span style="font-size:36px">${e}</span>${n}<span style="margin-left:auto;color:#3e9a52">+</span></div>` : '').join('')}
      <div style="margin-top:16px;text-align:center;font:900 30px Cairo;color:#fff;border-radius:16px;padding:8px;background:${lt > 3.3 ? '#3e9a52' : '#5a7fd6'};transform:scale(${lt > 3.3 && lt < 3.6 ? .92 : 1})">${lt > 3.3 ? '✓ Envoyé' : 'Envoyer ➜'}</div></div></div>`, pst(lt, -.1, .3, 60));
    if (lt > 3.4) { const k = P(lt, 3.4, 1.5); h += box(lerp(700, 760, k), lerp(720, 760, k), 60, 60, `<div style="font-size:54px">⚡</div>`, `opacity:${1 - k * .3}`); }
    h += box(560, 780, 440, 280, `<div style="width:100%;height:100%;background:#1f2f5c;border:6px solid ${K};border-radius:20px;box-shadow:8px 8px 0 ${K};padding:16px;direction:ltr;color:#fff">
      <div style="font:900 26px Cairo;color:#ffc83d">🍳 CUISINE · #12 NEW</div><div style="font:800 26px Cairo;margin-top:8px">T5 · 🍲 Tajine · ☕☕ · 🥗</div><div style="font:800 24px Cairo;color:#5fcf86;margin-top:8px">⏱ 00:0${Math.max(0, Math.floor(lt - 3.8))}</div></div>`, pst(lt, 3.8, .3, 40));
    h += chip(470, 1100, '➕ أوبسيون: إلا بغيتي', lt, .1, '#ffc83d', '#1d2a4d', 30);
    return { bg: '#dde7fb', tag: '📱 Tablette (option)', html: h, pose: lt < 3.4 ? 'present' : 'thumbs', mood: 'happy' };
  };
  // 5. kitchen display with timers
  S.s05 = lt => {
    let h = '';
    const T = [['#12', 'T5', 3, '#5fcf86'], ['#13', 'T2', 7, '#ffc83d'], ['#14', 'T8', 12, '#e5484d']];
    h += box(460, 330, 600, 420, `<div style="width:100%;height:100%;background:#1f2f5c;border:6px solid ${K};border-radius:24px;box-shadow:8px 8px 0 ${K};padding:18px;display:flex;gap:14px;direction:ltr">
      ${T.map(([n, tb, m, c], i) => `<div style="flex:1;background:#fff;border-radius:14px;border-top:14px solid ${c};padding:10px;font:800 22px Cairo;color:#1d2a4d;opacity:${cl((lt - i * .3) * 3)}">${n} · ${tb}<div style="font-size:34px;margin:8px 0">${['🍲', '🥘', '🍔'][i]}</div><div style="color:${c};font:1000 30px Cairo">⏱ ${String(m + Math.floor(lt / 1.5)).padStart(2, '0')}:${String(Math.floor(lt * 7) % 60).padStart(2, '0')}</div></div>`).join('')}</div>`, pst(lt, -.1, .3, 60));
    h += big(620, 800, '👨‍🍳', lt, 1.6, 170, `transform:rotate(${Math.sin(lt * 4) * 6}deg)`);
    h += chip(820, 860, '👍 واضح!', lt, 2.0, '#5fcf86', '#fff', 34);
    return { bg: '#ffe9cc', tag: '🍳 Kitchen Screen', html: h, pose: lt < 1.5 ? 'point' : 'thumbs', mood: 'happy' };
  };
  // 6. POS cashier: pay, print, split
  S.s06 = lt => {
    let h = '';
    h += box(470, 300, 560, 380, `<div style="width:100%;height:100%;background:${K};border-radius:26px;padding:14px;box-shadow:8px 8px 0 #0004"><div style="width:100%;height:100%;background:#fff;border-radius:16px;padding:16px 20px;direction:ltr">
      <div style="font:900 28px Cairo;color:#5a7fd6">🧾 Table 5</div><div style="font:1000 72px Cairo;color:#1d2a4d">245 DH</div>
      <div style="display:flex;gap:14px;margin-top:12px">${[['💵 Cash', 1.2], ['💳 Card', 1.9]].map(([s, a]) => `<div style="flex:1;text-align:center;font:900 30px Cairo;border:4px solid ${K};border-radius:14px;padding:8px;background:${lt > a && lt < a + .5 ? '#ffc83d' : '#eef0f4'}">${s}</div>`).join('')}</div></div></div>`, pst(lt, -.1, .3, 60));
    if (lt > 2.7) { const k = eo(P(lt, 2.7, 1.0)); h += box(660, 680, 200, lerp(0, 260, k), `<div style="width:100%;height:100%;background:#fffdf3;border:4px solid ${K};border-top:none;font:800 18px monospace;color:#1d2a4d;padding:10px;overflow:hidden;direction:ltr">KOPRAX POS<br>Tajine ... 85<br>Café x2 . 30<br>Salade ... 40<br>-------<br>TOTAL 245</div>`, ''); }
    if (lt > 5.1) [0, 1, 2, 3].forEach(i => { h += chip(460 + i * 150, 1000, `👤 61.25`, lt, 5.2 + i * .2, ['#dde7fb', '#dff3e1', '#ebe1fb', '#fff1c7'][i], '#1d2a4d', 26, 0); });
    if (lt > 6.0) h += chip(560, 1100, '➗ تقسم بوحدو!', lt, 7.8, '#5fcf86', '#fff', 34);
    return { bg: '#ebe1fb', tag: '💵 Caisse POS', html: h, pose: lt < 2.7 ? 'present' : lt < 5 ? 'point' : 'cheer', mood: 'happy' };
  };
  // 7. stock
  S.s07 = lt => {
    let h = '';
    const R = [['🍅 Tomates', 80, 12, '#e5484d'], ['🧅 Oignons', 70, 48, '#3e9a52'], ['☕ Café', 90, 60, '#3e9a52'], ['🥖 Pain', 75, 40, '#3e9a52']];
    h += box(470, 320, 560, 470, card(`<div style="padding:22px;direction:ltr"><div style="font:900 30px Cairo;color:#a8703f">📦 Stock</div>${R.map(([n, a, b, c], i) => { const v = lerp(a, b, eo(P(lt, .4, 2.6))); const warn = i === 0 && v < 25; return `<div style="margin-top:16px;font:800 24px Cairo;color:#1d2a4d">${n}<div style="height:26px;border:3px solid ${K};border-radius:10px;margin-top:4px;background:#eef0f4"><div style="height:100%;width:${v}%;border-radius:7px;background:${warn ? (Math.sin(lt * 12) > 0 ? '#e5484d' : '#ffb3b3') : c}"></div></div></div>`; }).join('')}</div>`), pst(lt, -.1, .3, 60));
    h += chip(490, 840, '⚠️ الطماطم قربات تسالي!', lt, 3.5, '#fde0e0', '#d94848', 36);
    h += big(820, 920, '🍅', lt, 3.7, 130, `transform:rotate(${Math.sin(lt * 9) * 15}deg)`);
    return { bg: '#f3e2cf', tag: '📦 Stock Auto', html: h, pose: lt < 3.4 ? 'present' : 'pointUp', mood: 'happy' };
  };
  // 8. owner apps: money in / out
  S.s08 = lt => {
    let h = '';
    const inV = Math.round(lerp(0, 12450, eo(P(lt, 3.0, 2.0)))), outV = Math.round(lerp(0, 3180, eo(P(lt, 4.6, 1.6))));
    h += box(500, 320, 340, 600, `<div style="width:100%;height:100%;background:#fff;border:7px solid ${K};border-radius:44px;box-shadow:8px 8px 0 ${K};padding:40px 20px;direction:ltr">
      <div style="font:900 26px Cairo;color:#5a7fd6">📱 Koprax · Patron</div>
      <div style="margin-top:16px;border:3px solid ${K};border-radius:14px;padding:10px;background:#dff3e1"><div style="font:800 20px Cairo;color:#2f7a43">⬇️ Entrées</div><div style="font:1000 40px Cairo;color:#2f7a43">+${inV.toLocaleString('en')} DH</div></div>
      <div style="margin-top:12px;border:3px solid ${K};border-radius:14px;padding:10px;background:#fde0e0;opacity:${cl((lt - 4.5) * 3)}"><div style="font:800 20px Cairo;color:#d94848">⬆️ Sorties</div><div style="font:1000 40px Cairo;color:#d94848">−${outV.toLocaleString('en')} DH</div></div>
      <div style="display:flex;gap:8px;align-items:flex-end;height:120px;margin-top:14px">${[40, 70, 55, 90, 110, 130].map((v, i) => `<div style="flex:1;height:${v * eo(P(lt, .6 + i * .15, .4))}px;background:${HD.PAL.blue[0]};border:3px solid ${K};border-radius:5px"></div>`).join('')}</div></div>`, pst(lt, -.1, .3, 60));
    h += chip(860, 360, '👀 كلشي', lt, .5, '#fff', '#1d2a4d', 30);
    h += chip(860, 470, '⏱ مباشر', lt, 5.4, '#ffc83d', '#1d2a4d', 30);
    h += big(860, 600, '🏖️', lt, 7.4, 120); h += big(860, 800, '😎🍹', lt, 7.8, 90);
    return { bg: '#d8f3ef', tag: '📈 Apps · كلشي باين', html: h, pose: lt < 3 ? 'present' : lt < 7.3 ? 'pointUp' : 'hips', mood: 'happy' };
  };
  // 9. staff PIN + audit, innocent cat
  S.s09 = lt => {
    let h = '';
    const d = Math.min(4, Math.max(0, Math.floor((lt - .3) / .25)));
    h += box(480, 320, 300, 380, card(`<div style="padding:20px;text-align:center;direction:ltr"><div style="font:900 24px Cairo;color:#8a63d2">🔒 PIN · Yassine</div><div style="font:1000 46px Cairo;letter-spacing:8px;margin:10px 0">${'●'.repeat(d)}${'○'.repeat(4 - d)}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<div style="border:3px solid ${K};border-radius:10px;font:900 26px Cairo;padding:4px">${n}</div>`).join('')}</div></div>`), pst(lt, -.1, .3, 60));
    h += box(800, 330, 260, 380, card(`<div style="padding:14px;font:800 18px Cairo;color:#1d2a4d;direction:ltr;line-height:1.7">📝 Journal<br>21:02 Yassine · +T5<br>21:14 Sara · encaisse<br>21:30 Omar · remise<br>21:42 Yassine · annule #128</div>`), pst(lt, 2.1, .3, 60));
    h += chip(480, 760, '🚫 الشفرة؟ ما بقاتش ممكنة', lt, 4.0, '#dff3e1', '#2f7a43', 32);
    if (lt > 6.3) h += big(600, 880, '😇🐈', lt, 6.3, 130);
    h += chip(820, 940, 'بري ✓', lt, 6.6, '#ffc83d', '#1d2a4d', 34);
    return { bg: '#ebe1fb', tag: '🔐 Anti-vol', html: h, pose: lt < 4 ? 'present' : lt < 6.2 ? 'pointUp' : 'thumbs', mood: 'happy' };
  };
  // 10. loyalty + branding
  S.s10 = lt => {
    let h = '';
    const st = Math.min(6, Math.floor(P(lt, 1.0, 2.2) * 6.01));
    h += box(470, 330, 300, 400, card(`<div style="padding:18px;text-align:center"><div style="font:900 24px Cairo;color:#8a63d2">⭐ Fidélité</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px">${[0, 1, 2, 3, 4, 5].map(i => `<div style="height:62px;border-radius:50%;border:4px solid ${K};background:${i < st ? '#ffc83d' : '#eef0f4'};display:flex;align-items:center;justify-content:center;font-size:30px">${i < st ? '☕' : ''}</div>`).join('')}</div><div style="margin-top:16px;font:900 24px Cairo;border-radius:12px;padding:6px;border:4px solid ${K};background:${st >= 6 ? '#5fcf86' : '#eef0f4'};color:${st >= 6 ? '#fff' : '#8a93a6'}">🎁 ${st >= 6 ? 'هدية!' : '· · ·'}</div></div>`), pst(lt, -.1, .3, 60));
    const COLS = ['#3e9a52', '#5a7fd6', '#d94848', '#e0a800'], ci = lt < 3.9 ? 0 : Math.min(3, Math.floor((lt - 3.9) / .35));
    h += box(800, 330, 230, 400, `<div style="width:100%;height:100%;background:#fff;border:6px solid ${K};border-radius:30px;box-shadow:6px 6px 0 ${K};overflow:hidden"><div style="height:120px;background:${COLS[ci]};display:flex;align-items:center;justify-content:center;border-bottom:5px solid ${K}"><div style="width:80px;height:80px;border-radius:50%;background:#fff;border:4px solid ${K};display:flex;align-items:center;justify-content:center;font-size:40px">${lt > 4.5 ? '🌿' : '?'}</div></div>${[0, 1, 2].map(() => `<div style="height:40px;border:3px solid ${K};border-radius:10px;margin:12px 14px 0;display:flex;align-items:center;padding:0 8px"><div style="width:24px;height:24px;border-radius:6px;background:${COLS[ci]}"></div></div>`).join('')}</div>`, pst(lt, 3.6, .3, 60));
    h += chip(500, 780, '🔁 الكليان كيرجع', lt, 2.0, '#fde0e0', '#d94848', 32);
    h += chip(790, 780, '🎨 ستيل ديالك', lt, 4.2, '#fff', '#1d2a4d', 32);
    return { bg: '#fde3d6', tag: '🎁 Loyalty · 🎨 Brand', html: h, pose: lt < 3.6 ? 'present' : 'point', mood: 'happy' };
  };
  // 11. everyone happy
  S.s11 = lt => {
    let h = '';
    h += big(480, 340, '👨‍🍳', lt, .1, 150, `transform:translateY(${-Math.abs(Math.sin(lt * 5)) * 20}px)`); h += chip(500, 560, '😄 فرحان', lt, .3, '#fff', '#1d2a4d', 30);
    h += big(780, 340, '🧑‍💼🛋️', lt, 1.2, 110); h += chip(800, 560, '😌 مرتاح', lt, 1.4, '#fff', '#1d2a4d', 30);
    h += big(600, 700, '😎🍹', lt, 2.9, 150); h += chip(620, 940, '🌴 خلّي الجو', lt, 3.2, '#ffc83d', '#1d2a4d', 36);
    return { bg: '#d3f0e2', tag: '😎 After', html: h, pose: lt < 2.8 ? 'present' : 'cheer', mood: 'happy' };
  };
  // 12. outro
  S.s12 = lt => {
    let h = '';
    h += box(480, 300, 560, 380, `<div style="text-align:center;transform:scale(${lerp(.6, 1, eb(P(lt, -.1, .4)))})"><div style="font-size:100px">🍽️</div><div style="font:1000 130px Cairo;color:#1d2a4d;line-height:1;letter-spacing:6px">POS</div><div style="font:900 38px Cairo;color:#5b6c96;letter-spacing:8px">by KOPRAX</div><div style="font:900 40px Cairo;color:#1d2a4d;margin-top:14px">السيستيم اللي كيخدم بلاصتك</div></div>`, '');
    ['🧾 Caisse', '📱 Tablette', '🍳 Cuisine', '📦 Stock', '📈 Patron'].forEach((s, i) => { h += chip(470 + (i % 3) * 190, 820 + Math.floor(i / 3) * 80, s, lt, .8 + i * .25, '#fff', '#1d2a4d', 28, 0); });
    h += box(500, 1010, 520, 110, `<div style="background:#25d366;color:#fff;border:6px solid ${K};border-radius:60px;box-shadow:6px 6px 0 ${K};text-align:center;font:1000 44px Cairo;padding:10px;transform:scale(${1 + .04 * Math.sin(lt * 6)})">💬 راسلنا دابا</div>`, pst(lt, 3.1, .35, 50));
    return { bg: '#fff1c7', tag: 'Koprax POS', html: h, pose: lt < 3.1 ? "present" : "wave", mood: 'happy' };
  };
  window.POS2 = S;
})();
