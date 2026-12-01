// Doodle-mascot "two restaurants" scenes.
(function () {
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), P = (t, a, d) => cl((t - a) / d);
  const eo = x => 1 - Math.pow(1 - x, 3), eb = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const pst = (t, a, d = .3, y = 40) => { const k = P(t, a, d), e = eb(k); return k <= 0 ? 'display:none' : `opacity:${cl(k * 4)};transform:translateY(${(1 - e) * y}px) scale(${lerp(.3, 1, e)})`; };
  const box = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
  const chip = (x, y, txt, t, a, bg = '#fff', col = '#1d2a4d', fs = 34) => box(x, y, 'auto', 'auto', `<div class="bubble" style="font-size:${fs}px;background:${bg};color:${col};direction:rtl">${txt}</div>`, pst(t, a) + ';white-space:nowrap');
  const K = '#1b1f2e';
  const S = {};
  S.d1 = lt => {
    let h = '';
    const split = eo(P(lt, 7.45, .8));
    // two restaurants (hand-drawn), they drift apart at "ولكن"
    const ax = lerp(470, 440, split), bx = lerp(790, 820, split), ry = lerp(330, 300, split);
    const tilt = s => `transform:rotate(${s * split * 4}deg)`;
    h += box(ax, ry, 250, 250, `<div style="${tilt(-1)}">${HD.icon('restaurant')}</div>`, pst(lt, 1.05, .35, 60));
    h += box(bx, ry, 250, 250, `<div style="${tilt(1)}">${HD.icon('restaurant')}</div>`, pst(lt, 1.35, .35, 60));
    h += chip(ax + 60, ry + 255, 'ريسطو 1', lt, 1.2, '#fde3d6', '#1d2a4d', 30);
    h += chip(bx + 60, ry + 255, 'ريسطو 2', lt, 1.5, '#dff3e1', '#1d2a4d', 30);
    // "=" between them until the split
    if (split < 1) h += box(725, ry + 80, 80, 80, `<div style="font:1000 90px Cairo;color:${K};text-align:center;opacity:${1 - split}">=</div>`, pst(lt, 2.6, .3));
    // similarity chips
    const fadeOut = 1 - P(lt, 7.3, .3);
    if (fadeOut > 0) [['📍 نفس المدينة', 2.6, '#dde7fb'], ['🍽️ مينيو كيتشابه', 4.4, '#fff1c7'], ['💰 ميزانية قريبة', 6.0, '#ebe1fb']].forEach(([s, a, bg], i) => {
      h += box(500, 700 + i * 110, 'auto', 'auto', `<div class="bubble" style="font-size:38px;background:${bg};color:#1d2a4d;direction:rtl;opacity:${fadeOut}">${s} <span style="color:#3e9a52">✓</span></div>`, pst(lt, a, .3) + ';white-space:nowrap');
    });
    // the fork: two roads, two decisions
    if (lt > 7.45) {
      const d = P(lt, 7.6, 1.0);
      h += box(450, 720, 620, 380, `<svg viewBox="0 0 620 380" style="width:100%;height:100%;overflow:visible"><g filter="url(#boil)">
        <path d="M310 380 L310 250" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="130" stroke-dashoffset="${130 * (1 - d)}"/>
        <path d="M310 250 Q300 120 140 40" stroke="#e0673f" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="330" stroke-dashoffset="${330 * (1 - P(lt, 8.0, .9))}"/>
        <path d="M310 250 Q320 120 480 40" stroke="#3e9a52" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="330" stroke-dashoffset="${330 * (1 - P(lt, 8.2, .9))}"/>
        <path d="M128 70 L140 40 L170 52" stroke="#e0673f" stroke-width="10" fill="none" stroke-linecap="round" opacity="${P(lt, 8.8, .2)}"/>
        <path d="M450 52 L480 40 L492 70" stroke="#3e9a52" stroke-width="10" fill="none" stroke-linecap="round" opacity="${P(lt, 9.0, .2)}"/></g></svg>`, '');
      h += chip(470, 700, 'قرار 1 ❓', lt, 9.0, '#fde3d6', '#1d2a4d', 32);
      h += chip(860, 700, 'قرار 2 ❓', lt, 9.3, '#dff3e1', '#1d2a4d', 32);
      h += chip(560, 1120, '⚡ جوج قرارات مختلفين', lt, 9.6, '#ffc83d', '#1d2a4d', 40);
    }
    const pose = lt < 1 ? 'wave' : lt < 2.5 ? 'present' : lt < 7.4 ? 'point' : lt < 9.5 ? 'pointUp' : 'shrug';
    return { bg: '#fff4e6', tag: '🍽️ جوج ريسطوات', html: h, pose, mood: 'happy' };
  };
  window.POSD = S;
})();
