// Voiced feature inserts for Koprax POS v5: languages, Google reviews, custom build, extra features.
(function () {
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), P = (t, a, d) => cl((t - a) / d);
  const eo = x => 1 - Math.pow(1 - x, 3), eb = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const pst = (t, a, d = .3, y = 40) => { const k = P(t, a, d), e = eb(k); return k <= 0 ? 'display:none' : `opacity:${cl(k * 4)};transform:translateY(${(1 - e) * y}px) scale(${lerp(.3, 1, e)})`; };
  const box = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
  const chip = (x, y, txt, t, a, bg = '#fff', col = '#1d2a4d', fs = 34, rtl = 1) => box(x, y, 'auto', 'auto', `<div class="bubble" style="font-size:${fs}px;background:${bg};color:${col};${rtl ? 'direction:rtl' : ''}">${txt}</div>`, pst(t, a) + ';white-space:nowrap');
  const K = '#1b1f2e';
  const card = (inner, st = '') => `<div style="width:100%;height:100%;background:#fff;border:6px solid ${K};border-radius:34px;box-shadow:8px 8px 0 ${K};${st}">${inner}</div>`;
  const tag = (txt, lt) => `<span style="${pst(lt, .05, .25, -30)};display:inline-block;background:#ffc83d;border:4px solid ${K};border-radius:14px;padding:2px 18px">${txt}</span>`;
  const G = '<span style="font-weight:1000"><span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span></span>';

  /* each scene: (lt) -> {bg, tag, html, pose[]} ; lt = time from voice start */
  const LANGS = [['طاجين دجاج', 'rtl', 'العربية', '🇲🇦'], ['Tajine de poulet', 'ltr', 'Français', '🇫🇷'], ['Chicken Tagine', 'ltr', 'English', '🇬🇧'], ['Tajín de pollo', 'ltr', 'Español', '🇪🇸'],
    ['Hähnchen-Tajine', 'ltr', 'Deutsch', '🇩🇪'], ['Tajine di pollo', 'ltr', 'Italiano', '🇮🇹'], ['塔吉锅鸡', 'ltr', '中文', '🇨🇳'], ['Tavuk tajin', 'ltr', 'Türkçe', '🇹🇷'], ['Тажин с курицей', 'ltr', 'Русский', '🇷🇺']];
  const SC = {};
  SC.lang = lt => {
    let h = '';
    const switches = [3.0, 3.87, 4.83, 5.9, 7.05, 7.45, 7.85, 8.25];
    let li = 0; switches.forEach((s, i) => { if (lt >= s) li = i + 1; });
    const lastS = li > 0 ? switches[li - 1] : -9, ph = P(lt, lastS, .22), fl = li > 0 && ph < 1 ? Math.abs(Math.cos(ph * Math.PI)) : 1;
    const L = LANGS[Math.max(0, Math.min(li - 1, LANGS.length - 1))];
    if (lt < 9.0) {
      h += box(470, 400, 560, 440, card(`<div style="padding:24px;transform:scaleX(${Math.max(.12, fl)})">
        <div style="height:200px;border-radius:22px;background:${HD.PAL.orange[0]};display:flex;align-items:center;justify-content:center;font-size:130px;border:4px solid ${K}">🍲</div>
        <div style="font:900 50px Cairo;color:#1d2a4d;margin-top:18px;direction:${L[1]};text-align:${L[1] === 'rtl' ? 'right' : 'left'};white-space:nowrap">${L[0]}</div>
        <div style="font:800 34px Cairo;color:#e0673f;direction:ltr">65 DH</div></div>`), pst(lt, -.25, .3, 60));
      h += chip(500, 300, `${L[3]} ${L[2]}`, lt, -.1, '#ffc83d', '#1d2a4d', 38, 0);
      // flags collecting under the card
      LANGS.forEach((l, i) => { if (i <= li - 1) h += box(480 + (i % 5) * 108, 880 + Math.floor(i / 5) * 100, 96, 90, `<div style="font-size:64px;text-align:center">${l[3]}</div>`, pst(lt, switches[i], .3, 30)); });
      if (lt > 7.05) h += chip(780, 1070, '+ 20 لغة', lt, 7.1, '#5fcf86', '#fff', 36);
    } else {
      // tourist reading the menu on his phone
      h += box(460, 380, 300, 520, `<div style="width:100%;height:100%;background:#fff;border:7px solid ${K};border-radius:44px;box-shadow:8px 8px 0 ${K};padding:40px 18px;direction:ltr">
        <div style="font:900 26px Cairo;color:#5a7fd6">🇫🇷 Menu</div>
        ${[['🍲', 'Tajine de poulet', '65'], ['🥘', 'Couscous royal', '80'], ['🥗', 'Salade marocaine', '30']].map(([e, n, p], i) => `<div style="display:flex;align-items:center;gap:10px;margin-top:16px;padding:10px;border:3px solid ${K};border-radius:14px;background:${i === 0 && lt > 11.9 ? '#dff3e1' : '#fff'}"><span style="font-size:40px">${e}</span><div style="font:800 21px Cairo;color:#1d2a4d;line-height:1.1">${n}<br><span style="color:#e0673f">${p} DH</span></div></div>`).join('')}
        <div style="margin-top:18px;text-align:center;font:900 24px Cairo;color:#fff;background:${lt > 11.9 ? '#3e9a52' : '#5a7fd6'};border-radius:14px;padding:8px">${lt > 11.9 ? '✓ Commande envoyée' : 'Commander'}</div></div>`, pst(lt, 9.05, .35, 60));
      h += chip(800, 380, '🧳 🇫🇷', lt, 9.1, '#fff', '#1d2a4d', 44, 0);
      h += chip(480, 975, '💡 فهم كلشي', lt, 10.8, '#ffc83d', '#1d2a4d', 32);
      h += chip(760, 975, '✓ بلا غلط', lt, 11.95, '#5fcf86', '#fff', 32);
      h += chip(540, 1085, '🔁 كيرجع عاوتاني… ❤️', lt, 13.6, '#fde0e0', '#d94848', 36);
    }
    const pose = lt < 3 ? 'present' : lt < 9 ? 'point' : lt < 13.5 ? 'pointUp' : 'thumbs';
    return { bg: '#fff1c7', tag: lt < 9 ? 'All Languages 🌍' : 'Tourists ✈️', html: h, pose };
  };
  SC.google = lt => {
    let h = '';
    if (lt < 4.7) {
      const stars = Math.min(5, Math.max(0, Math.floor((lt - 2.2) / .3) + 1));
      h += box(500, 360, 320, 560, `<div style="width:100%;height:100%;background:#fff;border:7px solid ${K};border-radius:44px;box-shadow:8px 8px 0 ${K};padding:44px 20px;text-align:center">
        <div style="font:900 30px Cairo;color:#3e9a52">✓ شكرا!</div><div style="font:800 26px Cairo;color:#1d2a4d;margin-top:8px">قيم التجربة ديالك</div>
        <div style="font-size:52px;margin-top:26px;letter-spacing:2px">${[0, 1, 2, 3, 4].map(i => `<span style="color:${i < stars ? '#fbbc05' : '#d5d9e2'};display:inline-block;transform:scale(${i < stars ? lerp(1.6, 1, eo(P(lt, 2.2 + i * .3, .2))) : 1})">★</span>`).join('')}</div>
        <div style="margin-top:26px;font:900 30px Cairo;background:#fff;border:4px solid ${K};border-radius:16px;padding:10px">${G}</div>
        <div style="margin-top:20px;font:800 22px Cairo;color:#8a93a6;direction:ltr">"Délicieux ! ⭐⭐⭐⭐⭐"</div></div>`, pst(lt, -.2, .3, 60));
      h += chip(850, 440, '🧾 #128', lt, .1, '#fff', '#1d2a4d', 30, 0);
      h += chip(560, 960, '👆 كليكة وحدة', lt, 3.4, '#ffc83d', '#1d2a4d', 34);
    } else {
      // Google Maps ranking: our restaurant climbs to #1
      const k = eo(P(lt, 5.4, 1.6)), rev = Math.round(lerp(126, 482, eo(P(lt, 5.2, 2.6))));
      const rows = [['Café Atlas', '4.3'], ['Le Petit Coin', '4.4'], ['Dar Tajine', '4.2']];
      h += box(470, 330, 560, 640, card(`<div style="padding:20px 22px;direction:ltr">
        <div style="display:flex;align-items:center;gap:10px;font:900 30px Cairo;color:#1d2a4d"><span style="font-size:40px">📍</span>${G}&nbsp;Maps</div>
        <div style="margin-top:10px;border:3px solid ${K};border-radius:14px;padding:6px 14px;font:700 22px Cairo;color:#8a93a6">🔍 restaurant près de moi</div>
        <div style="position:relative;height:420px;margin-top:14px">
          ${rows.map((r, i) => { const y = lerp(i * 105, (i + 1) * 105, k); return `<div style="position:absolute;left:0;right:0;top:${y}px;height:92px;border:3px solid ${K};border-radius:14px;background:#fff;display:flex;align-items:center;padding:0 14px;font:800 24px Cairo;color:#1d2a4d">${r[0]}<span style="margin-left:auto;color:#e0a800">★ ${r[1]}</span></div>`; }).join('')}
          <div style="position:absolute;left:0;right:0;top:${lerp(3 * 105, 0, k)}px;height:92px;border:5px solid ${K};border-radius:14px;background:#dff3e1;box-shadow:5px 5px 0 ${K};display:flex;align-items:center;padding:0 14px;font:900 26px Cairo;color:#1d2a4d">🍽️ Votre Resto<span style="margin-left:auto;color:#e0a800">★ 4.9 <span style="color:#8a93a6;font-size:20px">(${rev})</span></span></div>
        </div></div>`), pst(lt, 4.75, .35, 60));
      h += chip(520, 1000, '📈 #1 فـ Google Maps', lt, 6.6, '#5fcf86', '#fff', 34);
      [0, 1, 2, 3].forEach(i => { h += chip(500 + i * 130, 1110, ['🧍', '🧍‍♀️', '👨‍👩‍👧', '🧍'][i] + ' +1', lt, 8.6 + i * .35, '#fff', '#1d2a4d', 30, 0); });
    }
    const pose = lt < 4.7 ? 'present' : lt < 8.4 ? 'pointUp' : 'cheer';
    return { bg: '#dde7fb', tag: 'Google Reviews ⭐', html: h, pose };
  };
  SC.loyal = lt => {
    // loyalty card: stamps/points fill, reward unlocks, customer returns; then ON/OFF toggle
    let h = '';
    const T = { pts: 3.6, gift: 5.5, back: 7.5, choice: 10.9 };
    const pts = Math.round(lerp(0, 120, eo(P(lt, T.pts || 2.6, 2.4))));
    const stamps = Math.min(6, Math.floor(P(lt, T.pts || 2.6, 2.4) * 6.01));
    const rew = lt > (T.gift || 5.2);
    h += box(470, 340, 330, 560, `<div style="width:100%;height:100%;background:#fff;border:7px solid ${K};border-radius:44px;box-shadow:8px 8px 0 ${K};padding:40px 20px;text-align:center">
      <div style="font:900 28px Cairo;color:#8a63d2">⭐ Loyalty</div>
      <div style="font:1000 64px Cairo;color:#1d2a4d;direction:ltr;margin-top:6px">${pts}<span style="font-size:28px;color:#8a93a6"> pts</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:18px 6px 0">${[0, 1, 2, 3, 4, 5].map(i => `<div style="height:66px;border-radius:50%;border:4px solid ${K};background:${i < stamps ? '#ffc83d' : '#eef0f4'};display:flex;align-items:center;justify-content:center;font-size:34px;transform:scale(${i < stamps ? lerp(1.4, 1, eo(P(lt, (T.pts || 2.6) + (i + 1) * .4, .2))) : 1})">${i < stamps ? '☕' : ''}</div>`).join('')}</div>
      <div style="margin-top:20px;font:900 26px Cairo;border-radius:14px;padding:8px;border:4px solid ${K};background:${rew ? '#5fcf86' : '#eef0f4'};color:${rew ? '#fff' : '#8a93a6'}">${rew ? '🎁 قهوة فابور!' : '🎁 · · ·'}</div></div>`, pst(lt, -.2, .3, 60));
    h += chip(830, 380, '🧾 +20 pts', lt, (T.pts || 2.6) + .1, '#ebe1fb', '#5b3aa8', 30, 0);
    h += chip(830, 500, '🏷️ −10%', lt, (T.gift || 5.2) + .3, '#ffc83d', '#1d2a4d', 30, 0);
    h += chip(500, 940, '🔁 كيرجع عندك ديما', lt, T.back || 6.4, '#fde0e0', '#d94848', 34);
    // ON / OFF toggle: your choice
    if (lt > (T.choice || 9.0)) {
      const on = lt < 12.3 ? false : lt < 13.1 ? true : lt < 14.0 ? false : true;
      h += box(520, 1050, 470, 110, `<div style="white-space:nowrap;display:flex;align-items:center;gap:18px;background:#fff;border:5px solid ${K};border-radius:60px;box-shadow:6px 6px 0 ${K};padding:14px 24px;font:900 30px Cairo;color:#1d2a4d;direction:ltr">
        <div style="width:96px;height:52px;border-radius:30px;border:4px solid ${K};background:${on ? '#5fcf86' : '#d5d9e2'};position:relative"><div style="position:absolute;top:4px;left:${on ? 48 : 4}px;width:36px;height:36px;border-radius:50%;background:#fff;border:3px solid ${K}"></div></div>${on ? 'ON' : 'OFF'}<span style="font-size:24px;color:#8a93a6">· الاختيار ديالك</span></div>`, pst(lt, T.choice || 9.0, .3, 40));
    }
    const pose = lt < 2.5 ? 'present' : lt < 6.2 ? 'point' : lt < 8.8 ? 'cheer' : 'thumbs';
    return { bg: '#ebe1fb', tag: 'Loyalty Points 🎁', html: h, pose };
  };
  SC.custom = lt => {
    let h = '';
    const COLS = ['#3e9a52', '#5a7fd6', '#d94848', '#e0a800', '#8a63d2'];
    const ci = lt < 3.0 ? 0 : Math.min(4, Math.floor((lt - 3.0) / .3));
    const ac = COLS[ci], logo = lt > 4.3;
    h += box(500, 360, 330, 560, `<div style="width:100%;height:100%;background:#fff;border:7px solid ${K};border-radius:44px;box-shadow:8px 8px 0 ${K};overflow:hidden">
      <div style="height:150px;background:${ac};display:flex;align-items:center;justify-content:center;border-bottom:5px solid ${K}">
        <div style="width:100px;height:100px;border-radius:50%;background:#fff;border:5px solid ${K};display:flex;align-items:center;justify-content:center;font:1000 ${logo ? 46 : 22}px Cairo;color:${logo ? ac : '#8a93a6'}">${logo ? '🌿' : 'LOGO'}</div></div>
      <div style="text-align:center;font:900 28px Cairo;color:#1d2a4d;margin-top:10px">${logo ? 'Le Jardin' : '· · ·'}</div>
      ${[0, 1, 2].map(r => `<div style="height:56px;border-radius:12px;border:3px solid ${K};margin:12px 18px 0;display:flex;align-items:center;padding:0 10px"><div style="width:34px;height:34px;border-radius:8px;background:${ac}"></div><div style="flex:1;height:8px;border-radius:4px;background:#c8cede;margin-left:10px"></div></div>`).join('')}</div>`, pst(lt, -.2, .3, 60));
    // colour swatches
    if (lt > 2.9) h += box(860, 380, 120, 420, COLS.map((c, i) => `<div style="width:84px;height:64px;border-radius:16px;background:${c};border:5px solid ${K};margin-bottom:14px;${i === ci ? `box-shadow:0 0 0 6px #ffc83d` : ''}"></div>`).join(''), pst(lt, 2.95, .3, 40));
    if (lt < 4.3) h += chip(540, 292, '🎨 الألوان ديالك', lt, 3.0, '#fff', '#1d2a4d', 30);
    else h += chip(580, 292, '🖼️ اللوغو ديالك', lt, 4.3, '#fff', '#1d2a4d', 30);
    ['🛵 Livraison', '🎁 Fidélité', '📅 Réservation', '🧩 …'].forEach((s, i) => { h += chip(480 + (i % 2) * 270, 950 + Math.floor(i / 2) * 90, s, lt, 5.6 + i * .45, ['#dde7fb', '#ebe1fb', '#dff3e1', '#ffc83d'][i], '#1d2a4d', 30, 0); });
    h += chip(560, 1150, '✓ خصيصا ليك', lt, 7.9, '#5fcf86', '#fff', 36);
    const pose = lt < 3 ? 'present' : lt < 5.5 ? 'point' : lt < 7.8 ? 'pointUp' : 'thumbs';
    return { bg: '#fde3d6', tag: 'Built for You 🎨', html: h, pose };
  };
  SC.feat = lt => {
    // reuse the original burst cards (AI stock, anti-theft, server) timed to the voice
    const subs = [[-.2, 1, 'AI Inventory', 'pointUp'], [3.1, 4, 'Anti-theft', 'present'], [6.6, 5, 'Your Server', 'thumbs']];
    let s = subs[0]; subs.forEach(x => { if (lt >= x[0]) s = x; });
    window.burstFrame(s[1] * 2 + Math.min(1.99, (lt - s[0]) * .85));
    const h = document.getElementById('xtra').innerHTML;
    return { bg: window.BURST[s[1]].bg, tag: s[2], html: h, pose: s[3], tagT: lt - s[0] };
  };

  window.insFrame = function (id, lt) {
    const r = SC[id](lt);
    document.getElementById('burstBg').style.background = r.bg;
    document.getElementById('xtra').innerHTML = r.html;
    document.getElementById('btag').innerHTML = tag(r.tag, r.tagT !== undefined ? r.tagT : lt + .3);
    document.getElementById('btxt').innerHTML = '';
    return r.pose;
  };
})();
