// Extra feature overlays + 10s feature burst for the Koprax POS video.
(function () {
  const TB0 = 46.5, BL = 12;
  window.XT = { TB0, BL };
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), P = (t, a, d) => cl((t - a) / d);
  const eo = x => 1 - Math.pow(1 - x, 3), eb = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const pst = (t, a, d = .3, y = 40) => { const k = P(t, a, d), e = eb(k); return k <= 0 ? 'display:none' : `opacity:${cl(k * 4)};transform:translateY(${(1 - e) * y}px) scale(${lerp(.3, 1, e)})`; };
  const box = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
  const chip = (x, y, txt, t, a, bg = '#fff', col = '#1d2a4d', fs = 34, rtl = 1) => box(x, y, 'auto', 'auto', `<div class="bubble" style="font-size:${fs}px;background:${bg};color:${col};${rtl ? 'direction:rtl' : ''}">${txt}</div>`, pst(t, a) + ';white-space:nowrap');
  const svg = (vb, inner) => `<svg viewBox="${vb}" style="width:100%;height:100%" overflow="visible"><g filter="url(#boil)">${inner}</g></svg>`;
  const K = '#1b1f2e';

  /* ---------- overlays on existing scenes ---------- */
  const APPS = [['🧾', 'POS', 'blue'], ['🛎️', 'Waiter', 'orange'], ['🍳', 'Kitchen', 'red'], ['📱', 'Menu', 'teal'], ['📊', 'Office', 'purple'], ['📦', 'Inventory', 'brown'], ['💓', 'Pulse', 'green']];
  window.xtraFrame = function (t, IT) {
    let h = '';
    // 7 apps around POS logo
    if (t > 10.0 && t < 12.1) {
      ['h1', 'h2', 'h3'].forEach(id => IT[id] && (IT[id].style.display = 'none'));
      h += chip(560, 735, '7 تطبيقات… فسيستيم واحد', t, 10.05, '#ffc83d');
      APPS.forEach(([e, n, c], i) => { const col = i % 4, row = Math.floor(i / 4), x = 470 + col * 145 + (row ? 72 : 0), y = 830 + row * 170;
        h += box(x, y, 130, 150, `<div style="width:120px;height:120px;border-radius:30px;background:${HD.PAL[c][0]};border:5px solid ${K};box-shadow:5px 5px 0 ${K};display:flex;align-items:center;justify-content:center;font-size:60px">${e}</div><div style="text-align:center;font:900 22px Cairo;color:#1d2a4d;margin-top:2px">${n}</div>`, pst(t, 10.2 + i * .1, .28, 60)); });
    }
    // AR dish on table + shared cart
    if (t > 16.9 && t < 20.8) {
      h += box(690, 860, 170, 140, `<div style="position:absolute;left:10px;top:20px;width:150px;height:110px;border:4px dashed #5b8cff;border-radius:14px"></div><div style="position:absolute;left:0;right:0;top:10px;text-align:center;font-size:86px">🍲</div>`, pst(t, 17.0, .35));
      if (t < 18.6) h += chip(600, 1150, '🧊 3D · AR فوق الطابلة', t, 17.15, '#dde7fb', '#1d2a4d', 28);
      if (t > 18.6) h += chip(455, 1150, '🛒 الطابلة كاملة… كوموند وحدة · 🔒 PIN', t, 18.7, '#ffc83d', '#1d2a4d', 28);
    }
    // kitchen ticket timer
    if (t > 25.4 && t < 28.5) { const s = Math.floor((t - 25.4) * 14); h += chip(820, 1080, `⏱ 00:${String(s).padStart(2, '0')}`, t, 25.4, '#fde3d6', '#1d2a4d', 32, 0); }
    // waiter: merge tables + call
    if (t > 30.3 && t < 36.95) {
      if (IT.t4) { IT.t4.style.translate = `${-90 * eo(P(t, 30.4, .5))}px 0`; }
      if (t < 33.6) h += chip(635, 650, '↔ دمج الطوابل', t, 30.5, '#dde7fb', '#1d2a4d', 30);
      if (IT.t5 && t > 31.2) IT.t5.style.rotate = `${Math.sin(t * 24) * 6 * Math.max(0, 1 - (t - 31.2) / 1.5)}deg`;
      h += chip(880, 560, '🔔 T6', t, 31.2, '#ffc83d', '#1d2a4d', 30, 0);
    }
    // office montage
    if (t > 42.4 && t < 46.5) {
      const L = ['📊 التقارير', '💵 الكاسة', '🧾 المصاريف والضرائب', '👥 الخدامة والخلصة', '🎁 الفيديليتي والبروموسيون', '🏢 بزاف ديال الفروع', '🔐 الأدوار والصلاحيات'];
      const i = Math.min(L.length - 1, Math.floor((t - 42.4) / .58)), a = 42.4 + i * .58;
      h += chip(470, 1105, L[i], t, a, '#ebe1fb', '#1d2a4d', 34);
    }
    document.getElementById('xtra').innerHTML = h;
  };

  /* ---------- 10 s feature burst ---------- */
  const SUB = [
    { bg: '#dfe8ff', tag: 'Offline Mode', txt: ['طاح', 'الإنترنت؟', 'الخدمة', 'ما', 'كتوقفش'], hl: 4, pose: 'point' },
    { bg: '#ece4fb', tag: 'AI Inventory', txt: ['صور', 'الفاكتورة…', 'والستوك', 'كيدخل', 'بوحدو'], hl: 2, pose: 'pointUp' },
    { bg: '#fff1c7', tag: '4 Languages + AI', txt: ['4', 'ديال', 'اللغات…', 'والـ', 'AI', 'كيترجم', 'المونيو'], hl: 4, pose: 'present' },
    { bg: '#fde3d6', tag: 'Your Design', txt: ['ديزاين', 'على', 'قد', 'الريسطو', 'ديالك…', 'والموديلات', 'اللي', 'محتاج'], hl: 0, pose: 'point' },
    { bg: '#dff3e1', tag: 'Anti-theft', txt: ['كل', 'حركة', 'مسجلة…', 'والـ', 'PIN', 'ديال', 'المدير'], hl: 2, pose: 'pointUp' },
    { bg: '#d8f3ef', tag: 'Your Server', txt: ['السيرفر', 'ديالك،', 'الداتا', 'ديالك…', 'وبزاف', 'ديال', 'الفروع'], hl: 2, pose: 'thumbs' },
  ];
  window.BURST = SUB;
  const wifi = ok => svg('0 0 100 100', `<path d="M14 40 Q50 8 86 40 M26 54 Q50 32 74 54 M38 68 Q50 58 62 68" fill="none" stroke="${ok ? '#3e9a52' : '#d94848'}" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="80" r="7" fill="${ok ? '#3e9a52' : '#d94848'}"/>${ok ? '' : `<path d="M14 14 L86 86" stroke="#d94848" stroke-width="10" stroke-linecap="round"/>`}`);
  window.burstFrame = function (bt) {
    const si = Math.min(5, Math.floor(bt / 2)), lt = bt - si * 2, S = SUB[si];
    let h = '';
    if (si === 0) {
      h += box(500, 420, 480, 480, HD.icon('pos'), pst(lt, .05, .3, 60));
      const off = lt < 1.3; h += box(860, 330, 140, 140, wifi(!off), pst(lt, .2, .25));
      if (off) h += chip(560, 330, '⚠️ Offline', lt, .3, '#fde0e0', '#d94848', 30, 0);
      ['+45 DH', '+60 DH', '+32 DH'].forEach((s, i) => { h += chip(470 + i * 170, 920, s, lt, .55 + i * .22, '#dff3e1', '#2f7a43', 30, 0); });
      if (!off) h += chip(540, 1040, '✓ Sync · 0 ضاع · 0 تعاود', lt, 1.35, '#5fcf86', '#fff', 30);
    }
    if (si === 1) {
      h += box(470, 340, 300, 360, HD.icon('paper'), pst(lt, .05, .3, 60));
      const y = 380 + (Math.sin(lt * 6) * .5 + .5) * 280; if (lt > .2 && lt < 1.1) h += box(470, y, 300, 10, '', 'background:#8a63d2;border-radius:5px;box-shadow:0 0 22px #8a63d2');
      h += chip(500, 300, '📸 ✨ AI', lt, .15, '#ebe1fb', '#5b3aa8', 30, 0);
      [['🍅 +10 kg', 0], ['🍗 +8 kg', 1], ['🫒 +5 L', 2]].forEach(([s, i]) => { const k = P(lt, 1.0 + i * .12, .5), x = lerp(800, 860, k), yy = lerp(420 + i * 100, 880, k); if (lt > .7 + i * .12) h += box(x, yy, 'auto', 'auto', `<div class="bubble" style="font-size:30px;background:#dff3e1">${s}</div>`, `opacity:${1 - k * .9};white-space:nowrap`); });
      h += box(800, 860, 220, 220, svg('0 0 100 100', HD.sh('path', 'd="M14 34 L50 18 L86 34 L86 78 L50 94 L14 78 Z"', 'brown') + `<path d="M14 34 L50 50 L86 34 M50 50 V94" fill="none" ${HD.S(5)}/>`), pst(lt, .4, .3));
      h += chip(560, 1080, '📦 الستوك تزاد ✓', lt, 1.5, '#5fcf86', '#fff', 30);
    }
    if (si === 2) {
      const L = [['طاجين دجاج', 'rtl', 'AR'], ['Tajine de poulet', 'ltr', 'FR'], ['Chicken Tagine', 'ltr', 'EN'], ['Tajín de pollo', 'ltr', 'ES']];
      const li = Math.min(3, Math.floor(lt / .45)), ph = (lt % .45) / .45, fl = (lt > .1 && lt < 1.8 && ph < .25) ? Math.abs(Math.cos(ph / .25 * Math.PI)) : 1;
      h += box(480, 420, 540, 420, `<div style="width:100%;height:100%;background:#fff;border:6px solid ${K};border-radius:34px;box-shadow:8px 8px 0 ${K};padding:24px;transform:scaleX(${lt < .1 ? 1 : Math.max(.15, fl)})">
        <div style="height:200px;border-radius:22px;background:${HD.PAL.orange[0]};display:flex;align-items:center;justify-content:center;font-size:130px;border:4px solid ${K}">🍲</div>
        <div style="font:900 50px Cairo;color:#1d2a4d;margin-top:18px;direction:${L[li][1]};text-align:${L[li][1] === 'rtl' ? 'right' : 'left'};white-space:nowrap">${L[li][0]}</div>
        <div style="font:800 34px Cairo;color:#e0673f;direction:ltr">65 DH</div></div>`, pst(lt, .05, .3, 60));
      h += box(480, 330, 540, 70, `<div style="display:flex;gap:14px;justify-content:center">${L.map((l, i) => `<div class="bubble" style="font-size:28px;padding:4px 18px;background:${i === li ? '#ffc83d' : '#fff'}">${l[2]}</div>`).join('')}</div>`, pst(lt, .1, .3));
      h += chip(860, 880, '✨ AI', lt, .3, '#ebe1fb', '#5b3aa8', 36, 0); h += chip(500, 900, '💱 DH · € · $', lt, .7, '#dff3e1', '#1d2a4d', 32, 0);
    }
    if (si === 3) {
      const TH = [['Le Jardin', '#dff3e1', '#3e9a52', '🌿'], ['Nova', '#1f2f5c', '#5b8cff', '✦'], ['Rubis', '#fde0e0', '#d94848', '◆']];
      TH.forEach(([n, bgc, ac, ic], i) => { const x = 470 + i * 195, rot = (i - 1) * 6;
        h += box(x, 360 + Math.abs(i - 1) * 30, 180, 360, `<div style="width:100%;height:100%;background:${bgc};border:6px solid #1b1f2e;border-radius:30px;box-shadow:6px 6px 0 #1b1f2e;padding:16px 12px;transform:rotate(${rot}deg)">
          <div style="width:56px;height:56px;border-radius:50%;background:${ac};margin:0 auto;display:flex;align-items:center;justify-content:center;color:#fff;font-size:30px;border:4px solid #1b1f2e">${ic}</div>
          <div style="font:900 24px Cairo;color:${i === 1 ? '#fff' : '#1d2a4d'};text-align:center;margin-top:6px">${n}</div>
          ${[0, 1, 2].map(r => `<div style="height:44px;border-radius:10px;background:${i === 1 ? '#2c3a6b' : '#fff'};border:3px solid #1b1f2e;margin-top:10px;display:flex;align-items:center;padding:0 8px"><div style="width:26px;height:26px;border-radius:6px;background:${ac}"></div><div style="flex:1;height:6px;border-radius:3px;background:${i === 1 ? '#5b6c96' : '#c8cede'};margin-left:8px"></div></div>`).join('')}</div>`, pst(lt, .1 + i * .15, .3, 80)); });
      h += chip(500, 860, '🎨 اللوغو، الألوان، والخط ديالك', lt, .7, '#fff', '#1d2a4d', 30);
      h += chip(540, 960, '🧩 غير الموديلات اللي محتاج', lt, 1.0, '#ffc83d', '#1d2a4d', 30);
    }
    if (si === 4) {
      const v = Math.round(14280 * eo(P(lt, .2, 1.2)));
      h += box(500, 330, 300, 560, `<div style="width:100%;height:100%;background:#fff;border:7px solid ${K};border-radius:44px;box-shadow:8px 8px 0 ${K};padding:40px 22px;direction:ltr">
        <div style="font:900 28px Cairo;color:#3e9a52">💓 Pulse · Today</div><div style="font:1000 52px Cairo;color:#1d2a4d;margin-top:8px">${v.toLocaleString('en')} DH</div>
        <div style="display:flex;gap:12px;align-items:flex-end;height:180px;margin-top:20px">${[40, 70, 55, 95, 120, 150].map((hh, i) => `<div style="flex:1;height:${hh * eo(P(lt, .3 + i * .08, .4))}px;background:${HD.PAL.green[0]};border:4px solid ${K};border-radius:6px"></div>`).join('')}</div></div>`, pst(lt, .05, .3, 60));
      h += chip(690, 330, '⚠️ فرق فالكاسة −120 DH', lt, .7, '#fde3d6', '#1d2a4d', 26);
      h += chip(470, 920, '📝 Youssef · ألغى تيكي #128 · 21:42', lt, 1.0, '#fff', '#1d2a4d', 28);
      h += chip(560, 1030, `🔒 PIN ${'●'.repeat(Math.min(4, Math.max(0, Math.floor((lt - 1.3) / .12))))}${'○'.repeat(4 - Math.min(4, Math.max(0, Math.floor((lt - 1.3) / .12))))}`, lt, 1.3, '#ffc83d', '#1d2a4d', 30, 0);
    }
    if (si === 5) {
      h += box(560, 360, 360, 500, svg('0 0 120 170', [0, 1, 2].map(i => HD.sh('rect', `x="10" y="${10 + i * 48}" width="100" height="40" rx="8"`, 'teal') + `<circle cx="26" cy="${30 + i * 48}" r="5" fill="#3e9a52"/><path d="M44 ${30 + i * 48} H96" ${HD.S(4)}/>`).join('') + HD.sh('rect', 'x="78" y="120" width="40" height="34" rx="6"', 'yellow') + `<path d="M86 120 V110 Q98 96 110 110 V120" fill="none" ${HD.S(5)}/>`), pst(lt, .05, .3, 60));
      ['🌐 Install من الـ Browser', '⟳ Update و 💾 Backup بكليكة', '🏢 بزاف ديال الفروع'].forEach((s, i) => { h += chip(480 + (i % 2) * 40, 900 + i * 85, s, lt, .5 + i * .25, ['#dde7fb', '#dff3e1', '#ffc83d'][i], '#1d2a4d', 30); });
    }
    document.getElementById('burstBg').style.background = S.bg;
    document.getElementById('xtra').innerHTML = h;
    // tag + text
    document.getElementById('btag').innerHTML = `<span style="${pst(lt, .05, .25, -30)};display:inline-block;background:#ffc83d;border:4px solid ${K};border-radius:14px;padding:2px 18px">${S.tag}</span>`;
    document.getElementById('btxt').innerHTML = S.txt.map((w, i) => `<span style="display:inline-block;margin:0 .12em;padding:0 .12em;border-radius:12px;${i === S.hl ? 'background:#ffcf3f;' : ''}${pst(lt, .1 + i * .13, .2, 22)}">${w}</span>`).join(' ');
    return S.pose;
  };
})();
