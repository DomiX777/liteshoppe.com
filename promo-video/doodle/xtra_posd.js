// Doodle-mascot "two restaurants" video: 9 voiced scenes.
(function () {
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), P = (t, a, d) => cl((t - a) / d);
  const eo = x => 1 - Math.pow(1 - x, 3), eb = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const pst = (t, a, d = .32, y = 40) => { const k = P(t, a, d), e = eb(k); return k <= 0 ? 'display:none' : `opacity:${cl(k * 4)};transform:translateY(${(1 - e) * y}px) scale(${lerp(.4, 1, e)})`; };
  const box = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
  const chip = (x, y, txt, t, a, bg = '#fff', col = '#1d2a4d', fs = 34) => box(x, y, 'auto', 'auto', `<div class="bubble" style="font-size:${fs}px;background:${bg};color:${col};direction:rtl">${txt}</div>`, pst(t, a) + ';white-space:nowrap');
  const K = '#1b1f2e', ORG = '#e0673f', GRN = '#3e9a52';
  const float = (t, a = 6, s = 1.6, ph = 0) => `translateY(${Math.sin(t * s + ph) * a}px)`;
  // word -> time (relative to voice start) per scene
  const WT = {}; (window.SCN || []).forEach(sc => { const m = {}; sc.caps.forEach(c => c[0].forEach(([w, t]) => { if (m[w] === undefined) m[w] = t - sc.lead; })); WT[sc.id] = m; });
  const w = (id, word, d) => (WT[id] && WT[id][word] !== undefined ? WT[id][word] : d);
  const resto = (x, y, s, lt, a, label, col, extra = '') => box(x, y, s, s, `<div style="transform:${float(lt, 4, 1.4, x)}">${HD.icon('restaurant')}</div>${extra}`, pst(lt, a, .35, 60)) + chip(x + s / 2 - 70, y + s - 4, label, lt, a + .15, col === ORG ? '#fde3d6' : '#dff3e1', '#1d2a4d', 30);
  const megaphone = (x, y, lt, a) => {
    const k = P(lt, a, .3); if (k <= 0) return '';
    const waves = [0, 1, 2].map(i => { const q = (lt * 1.3 + i / 3) % 1; return `<path d="M${120 + q * 70} ${30 - q * 30} Q${150 + q * 80} 70 ${120 + q * 70} ${110 + q * 30}" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" opacity="${(1 - q) * k}"/>`; }).join('');
    return box(x, y, 220, 140, `<svg viewBox="0 0 220 140" style="width:100%;height:100%;overflow:visible"><g filter="url(#boil)" transform="rotate(${Math.sin(lt * 9) * 3} 60 70)"><path d="M10 52 L30 52 L100 12 L100 128 L30 88 L10 88 Z" fill="#ffc83d" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M30 52 L30 88" stroke="${K}" stroke-width="6"/>${waves}</g></svg>`, pst(lt, a, .3, 30));
  };
  const walker = (x, y, h, opts, lt, ph, op = 1) => box(x, y, h * .53, h, `<div style="width:100%;height:100%;transform:translateY(${-Math.abs(Math.sin(lt * 5 + ph)) * 10}px) rotate(${Math.sin(lt * 5 + ph) * 3}deg)">${person(opts)}</div>`, `opacity:${op}`);
  const draw = (d, len, k, col = K, wdt = 8, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wdt}" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - cl(k))}" ${extra}/>`;
  const card = (inner, bg = '#fff') => `<div style="width:100%;height:100%;background:${bg};border:6px solid ${K};border-radius:30px;box-shadow:8px 8px 0 ${K};padding:18px 22px;box-sizing:border-box;direction:rtl">${inner}</div>`;
  const S = {};

  // 1. same city, similar menu, similar prices… but two decisions
  S.d1 = lt => {
    const id = 'd1'; let h = '';
    const tSplit = w(id, 'ولكن', 7.4), split = eo(P(lt, tSplit, .8));
    const ax = lerp(470, 445, split), bx = lerp(800, 825, split), ry = lerp(320, 300, split);
    h += resto(ax, ry, 230, lt, .9, 'ريسطو 1', ORG) + resto(bx, ry, 230, lt, 1.25, 'ريسطو 2', GRN);
    if (split < 1) h += box(728, ry + 70, 80, 90, `<div style="font:1000 92px Cairo;color:${K};text-align:center;opacity:${1 - split}">=</div>`, pst(lt, w(id, 'المدينة…', 2.1) - .2, .3));
    const fo = 1 - P(lt, tSplit - .1, .3);
    if (fo > 0) [['📍 نفس المدينة', w(id, 'المدينة…', 2.1) - .15, '#dde7fb'], ['🍽️ مينيو تقريبا كيتشابه', w(id, 'المينيو', 3.3), '#fff1c7'], ['🏷️ أثمنة تقريبا بحال بحال', w(id, 'والأثمنة', 5.3), '#ebe1fb']].forEach(([s, a, bg], i) => {
      h += box(470, 680 + i * 112, 'auto', 'auto', `<div class="bubble" style="font-size:38px;background:${bg};color:#1d2a4d;direction:rtl;opacity:${fo}">${s} <span style="color:${GRN}">≈</span></div>`, pst(lt, a, .32) + ';white-space:nowrap');
    });
    if (lt > tSplit) {
      const d = P(lt, tSplit + .1, .8), t2 = w(id, 'القرارات', 8.7);
      h += box(450, 720, 620, 380, `<svg viewBox="0 0 620 380" style="width:100%;height:100%;overflow:visible"><g filter="url(#boil)">${draw('M310 380 L310 250', 130, d)}${draw('M310 250 Q300 120 140 40', 330, P(lt, tSplit + .5, .8), ORG, 10)}${draw('M310 250 Q320 120 480 40', 330, P(lt, tSplit + .7, .8), GRN, 10)}
        <path d="M112 62 L140 40 L150 74" stroke="${ORG}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${P(lt, tSplit + 1.2, .2)}"/><path d="M470 74 L480 40 L508 62" stroke="${GRN}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${P(lt, tSplit + 1.4, .2)}"/></g></svg>`, '');
      h += chip(520, 650, 'قرار 1 ❓', lt, t2 - .1, '#fde3d6', '#1d2a4d', 32) + chip(860, 650, 'قرار 2 ❓', lt, t2 + .15, '#dff3e1', '#1d2a4d', 32);
      h += chip(560, 1120, '⚡ جوج قرارات مختلفين', lt, w(id, 'مختلفين', 9.3) - .1, '#ffc83d', '#1d2a4d', 40);
    }
    const pose = lt < .9 ? 'wave' : lt < 2 ? 'present' : lt < tSplit ? 'point' : lt < w(id, 'مختلفين', 9.3) ? 'pointUp' : 'shrug';
    return { bg: '#fff4e6', tag: '🍽️ جوج ريسطوات', html: h, pose, mood: 'happy' };
  };
  // 2. restaurant 1 talks to everyone
  S.d2 = lt => {
    const id = 'd2'; let h = '';
    h += resto(460, 300, 220, lt, 0, 'ريسطو 1', ORG);
    h += megaphone(700, 330, lt, .4);
    const P4 = [[{ pose: 'browse', shirt: '#5a7fd6', item: 'phone' }, 'الطلبة،', 2.3, '🎓 الطلبة'], [{ pose: 'stand', shirt: '#a8703f', hat: false, apron: true }, 'الخدّامة،', 2.9, '👷 الخدّامة'],
      [{ pose: 'happy', shirt: '#3e9a52' }, 'العائلات…', 3.9, '👨‍👩‍👧 العائلات'], [{ pose: 'wave', shirt: '#e0673f' }, 'جيعان.', 5.2, '😋 أي واحد جيعان']];
    P4.forEach(([o, word, d, lab], i) => { const a = w(id, word, d) - .25; if (lt > a) { const x = 480 + i * 140; h += walker(x, 760, 240, o, lt, i * 1.3, cl((lt - a) * 3)); h += chip(i < 2 ? 470 + i * 290 : 470 + (i - 2) * 290, i < 2 ? 600 : 668, lab, lt, a + .05, '#fff', '#1d2a4d', 28); } });
    const tm = w(id, 'الماكلة', 7.8);
    h += box(480, 1050, 'auto', 'auto', `<div class="bubble" style="font-size:40px;background:#ffc83d;color:#1d2a4d;direction:rtl;border-radius:30px">📢 الماكلة ديالنا بنينة! 😋</div>`, pst(lt, tm - .1, .35) + ';white-space:nowrap');
    const pose = lt < 2 ? 'point' : lt < tm ? 'present' : 'cheer';
    return { bg: '#fde3d6', tag: 'ريسطو 1 · للناس كاملين', html: h, pose, mood: 'happy' };
  };
  // 3. restaurant 2 focuses on running well
  S.d3 = lt => {
    const id = 'd3'; let h = '';
    h += resto(460, 300, 220, lt, 0, 'ريسطو 2', GRN);
    h += box(700, 310, 350, 230, card(`<div style="font:900 34px Cairo;color:#1d2a4d">🎯 حاجة وحدة</div><div style="font:1000 44px Cairo;color:${GRN};margin-top:8px;white-space:nowrap">⚙️ يخدم مزيان</div>`, '#fff'), pst(lt, w(id, 'وحدة:', 1.6) - .3, .35));
    const tw = w(id, 'الكليان', 3.9);
    h += box(470, 640, 280, 230, card(`<div style="font:800 28px Cairo;color:#8a93a6">⏱ التسنية</div><div style="font:1000 72px Cairo;color:${GRN};direction:ltr;text-align:right">0:00</div>`), pst(lt, tw - .1, .35));
    if (lt > tw) h += walker(820, 600, 280, { pose: 'thumbs', shirt: '#5a7fd6', mood: 'happy' }, lt * .2, 0);
    h += box(470, 910, 560, 150, card(`<div style="display:flex;align-items:center;gap:16px;font:900 38px Cairo;color:#1d2a4d">🧾 الكوموند <span style="margin-right:auto;color:${GRN};font-size:46px">✓ بلا غلط</span></div>`), pst(lt, w(id, 'والكوموند', 5.1) - .1, .35));
    const pose = lt < 1.5 ? 'present' : lt < tw ? 'pointUp' : 'thumbs';
    return { bg: '#dff3e1', tag: 'ريسطو 2 · يخدم مزيان', html: h, pose, mood: 'happy' };
  };
  // 4. everything built around organisation
  S.d4 = lt => {
    const id = 'd4'; let h = '';
    const hubA = w(id, 'التنظيم:', 3.3) - .2, cx = 790, cy = 590;
    h += box(cx - 115, cy - 115, 230, 230, `<div style="transform:${float(lt, 5, 1.5)}">${HD.icon('pos')}</div>`, pst(lt, hubA, .4, 40));
    h += chip(cx - 130, cy + 115, '🧠 Koprax POS', lt, hubA + .2, '#ffc83d', '#1d2a4d', 32);
    const SAT = [['receipt', '🧾 الكاشير', 'الكاشير،', 4.2, 540, 300], ['chef', '🍳 الكوزينة', 'الكوزينة،', 5.0, 870, 300], ['paper', '📦 الستوك', 'الستوك…', 5.6, 540, 790], ['phone', '📱 التطبيق', 'التطبيق', 7.0, 870, 790]];
    let lines = '';
    SAT.forEach(([ic, lab, word, d, x, y]) => {
      const a = w(id, word, d) - .15, k = P(lt, a, .5);
      lines += draw(`M${cx} ${cy} L${x + 80} ${y + 80}`, 420, k, '#5b6c96', 6, 'stroke-dasharray-x');
      h += box(x, y, 160, 160, `<div style="transform:${float(lt, 4, 1.7, x)}">${HD.icon(ic)}</div>`, pst(lt, a, .35, 40)) + chip(x - 10, y + 160, lab, lt, a + .1, '#fff', '#1d2a4d', 28);
    });
    h = box(0, 0, 1080, 1920, `<svg viewBox="0 0 1080 1920" style="width:100%;height:100%"><g filter="url(#boil)">${lines}</g></svg>`) + h;
    const tk = w(id, 'فيه', 8.3);
    ['📊 المبيعات', '🧾 الكوموندات', '📦 الستوك', '👥 الخدّامة'].forEach((s, i) => { h += chip(470 + (i % 2) * 300, 1050 + Math.floor(i / 2) * 76, s, lt, tk - .1 + i * .18, '#fff1c7', '#1d2a4d', 28); });
    const pose = lt < hubA ? 'present' : lt < 6.9 ? 'point' : 'pointUp';
    return { bg: '#dde7fb', tag: 'مبني على التنظيم', html: h, pose, mood: 'happy' };
  };
  // 5. product people might like vs a clear reason to come back
  S.d5 = lt => {
    const id = 'd5'; let h = '';
    const tB = w(id, 'التاني', 3.2);
    h += box(460, 310, 600, 300, card(`<div style="display:flex;gap:18px;align-items:center"><div style="width:140px;height:140px">${HD.icon('restaurant')}</div><div><div style="font:900 30px Cairo;color:${ORG}">ريسطو 1</div><div style="font:900 40px Cairo;color:#1d2a4d;line-height:1.3">ماكلة يقدرو<br>يبغيوها 🤷</div></div></div>`, '#fff7f2'), pst(lt, .1, .4, 50) + `;opacity:${lt > tB ? .55 : 1}`);
    h += box(460, 680, 600, 320, card(`<div style="display:flex;gap:18px;align-items:center"><div style="width:140px;height:140px">${HD.icon('restaurant')}</div><div><div style="font:900 30px Cairo;color:${GRN}">ريسطو 2</div><div style="font:1000 42px Cairo;color:#1d2a4d;line-height:1.3">🔁 سبب واضح<br>باش يرجع</div></div></div>`, '#f2fbf4'), pst(lt, tB - .1, .4, 50) + `;transform-origin:50% 50%`);
    if (lt > w(id, 'يرجع', 5.6)) h += box(960, 650, 110, 110, `<div style="font-size:90px;transform:rotate(${Math.sin(lt * 4) * 10}deg) scale(${1 + .08 * Math.sin(lt * 6)})">✅</div>`, pst(lt, w(id, 'يرجع', 5.6), .3));
    const pose = lt < tB ? 'present' : 'thumbs';
    return { bg: '#fff1c7', tag: 'الفرق', html: h, pose, mood: 'happy' };
  };
  // 6. without a system, customers forget you
  S.d6 = lt => {
    const id = 'd6'; let h = '';
    h += resto(460, 300, 210, lt, 0, 'ريسطو 1', ORG) + megaphone(690, 320, lt, .2);
    h += chip(500, 600, '⚠️ بلا نظام', lt, w(id, 'نظام،', 2.7) - .2, '#fde0e0', '#d94848', 36);
    for (let i = 0; i < 4; i++) { const x = 470 + ((lt * 70 + i * 160) % 620), fade = cl(Math.min((x - 470) / 80, (1090 - x) / 80)); h += walker(x, 740, 230, { pose: 'stand', shirt: ['#5a7fd6', '#3e9a52', '#a8703f', '#8a63d2'][i], mood: lt > 5.4 ? 'sad' : 'happy' }, lt, i, fade * (1 - .5 * P(lt, 5.5, 1))); }
    const tf = w(id, 'كينساك.', 6.0);
    h += box(560, 1040, 'auto', 'auto', `<div class="bubble" style="font-size:44px;background:#fff;color:#1d2a4d;direction:rtl">😶 الكليان كينساك</div>`, pst(lt, tf - .3, .35) + ';white-space:nowrap');
    if (lt > tf - .3) h += box(820, 650, 120, 120, `<div style="font-size:90px;opacity:${.5 + .5 * Math.sin(lt * 3)}">💭</div>`, '');
    const pose = lt < 2.5 ? 'present' : lt < tf ? 'shrug' : 'think';
    return { bg: '#fde0e0', tag: 'بلا نظام', html: h, pose, mood: lt > 2.5 ? 'sad' : 'happy' };
  };
  // 7. success = customers who come back + you know everything
  S.d7 = lt => {
    const id = 'd7'; let h = '';
    const tR = w(id, 'رجع.', 3.9);
    const came = Math.round(lerp(0, 120, eo(P(lt, .6, 1.4)))), back = Math.round(lerp(0, 87, eo(P(lt, tR - .2, 1.2))));
    h += box(460, 300, 290, 250, card(`<div style="font:800 28px Cairo;color:#8a93a6">👣 كليان جا</div><div style="font:1000 80px Cairo;color:#8a93a6;direction:ltr;text-align:right">${came}</div>`), pst(lt, .4, .35) + `;opacity:${lt > tR ? .55 : 1}`);
    h += box(770, 300, 290, 250, card(`<div style="font:800 28px Cairo;color:${GRN}">🔁 كليان رجع</div><div style="font:1000 80px Cairo;color:${GRN};direction:ltr;text-align:right">${back}</div>`, '#f2fbf4'), pst(lt, tR - .3, .35));
    if (lt > tR) h += box(870, 250, 100, 100, `<div style="font-size:70px">⭐</div>`, pst(lt, tR + .3, .3));
    [['🧾 شنو بعتي', 'شنو', 5.8, '#dde7fb'], ['👥 شكون خدم', 'شكون', 6.4, '#ebe1fb'], ['💸 فين مشات الفلوس', 'مشات', 7.6, '#fff1c7']].forEach(([s, word, d, bg], i) => { h += box(480, 660 + i * 125, 'auto', 'auto', `<div class="bubble" style="font-size:42px;background:${bg};color:#1d2a4d;direction:rtl">${s} <span style="color:${GRN}">✓</span></div>`, pst(lt, w(id, word, d) - .2, .32) + ';white-space:nowrap'); });
    const pose = lt < tR ? 'present' : lt < 5.6 ? 'pointUp' : 'thumbs';
    return { bg: '#d8f3ef', tag: 'النجاح', html: h, pose, mood: 'happy' };
  };
  // 8. not the biggest — the best organised
  S.d8 = lt => {
    const id = 'd8'; let h = '';
    const tB = w(id, 'أكبر', 1.0), tO = w(id, 'أحسن', 3.0);
    h += box(470, 300, 230, 520, `<svg viewBox="0 0 230 520" style="width:100%;height:100%;overflow:visible"><g filter="url(#boil)"><rect x="20" y="20" width="190" height="500" fill="#eef0f4" stroke="${K}" stroke-width="7"/>${[0, 1, 2, 3, 4, 5].map(r => [0, 1, 2].map(c => `<rect x="${42 + c * 56}" y="${50 + r * 72}" width="36" height="44" fill="${HD.PAL.grey[0]}" stroke="${K}" stroke-width="4"/>`).join('')).join('')}</g></svg>`, pst(lt, tB - .3, .4, 60));
    h += chip(480, 840, 'أكبر ريسطو؟', lt, tB, '#fff', '#8a93a6', 32);
    if (lt > w(id, 'خاصك', 2.4)) h += box(470, 300, 230, 520, `<svg viewBox="0 0 230 520" style="width:100%;height:100%;overflow:visible"><g filter="url(#boil)">${draw('M10 10 L220 510', 570, P(lt, w(id, 'خاصك', 2.4), .4), '#d94848', 12)}</g></svg>`, '');
    h += box(770, 470, 260, 260, `<div style="transform:${float(lt, 5, 1.6)}">${HD.icon('restaurant')}</div>`, pst(lt, tO - .4, .4, 60));
    h += box(840, 330, 140, 140, `<div style="font-size:110px;text-align:center;transform:rotate(${Math.sin(lt * 3) * 8}deg)">🏆</div>`, pst(lt, tO, .35, 40));
    h += box(640, 860, 'auto', 'auto', `<div class="bubble" style="font-size:44px;background:#ffc83d;color:#1d2a4d;direction:rtl">⭐ أحسن واحد منظّم</div>`, pst(lt, w(id, 'منظّم.', 4.0) - .3, .35) + ';white-space:nowrap');
    const pose = lt < tO ? 'shrug' : 'cheer';
    return { bg: '#fff1c7', tag: 'الخلاصة', html: h, pose, mood: 'happy' };
  };
  // 9. outro / CTA
  S.d9 = lt => {
    let h = '';
    h += box(480, 300, 560, 380, `<div style="text-align:center;transform:scale(${lerp(.6, 1, eb(P(lt, -.15, .45)))})"><div style="width:150px;height:150px;margin:0 auto">${HD.icon('pos')}</div><div style="font:1000 130px Cairo;color:#1d2a4d;line-height:1;letter-spacing:6px">POS</div><div style="font:900 38px Cairo;color:#5b6c96;letter-spacing:8px">by KOPRAX</div></div>`, '');
    ['🧾 Caisse', '🍳 Cuisine', '📦 Stock', '📱 App'].forEach((s, i) => { h += chip(470 + (i % 2) * 280, 760 + Math.floor(i / 2) * 85, s, lt, .5 + i * .2, '#fff', '#1d2a4d', 30); });
    h += box(490, 960, 540, 120, `<div style="background:#ffc83d;color:#1d2a4d;border:6px solid ${K};border-radius:60px;box-shadow:6px 6px 0 ${K};text-align:center;font:1000 40px Cairo;padding:12px 6px;white-space:nowrap;transform:scale(${1 + .04 * Math.sin(lt * 6)});direction:rtl">💬 كتب "POS" فالكومونتير</div>`, pst(lt, .4, .35, 50));
    h += box(490, 1095, 540, 60, `<div style="text-align:center;font:800 32px Cairo;color:#5b6c96;direction:rtl">ونتواصلو معاك 🤝</div>`, pst(lt, 2.1, .35, 20));
    return { bg: '#fff4e6', tag: 'Koprax POS', html: h, pose: lt < 2 ? 'pointUp' : 'wave', mood: 'happy' };
  };
  window.POSD = S;
})();
