function drawLogo(t, a, x, y, sc) {
  const lg = IT.logo; if (t < a) return; lg.style.display = 'block'; lg.style.opacity = 1;
  const s = eb(P(t, a, .5)); lg.style.left = x + 'px'; lg.style.top = y + 'px'; lg.style.transform = `scale(${lerp(.4, 1, s) * sc})`;
  const d = (id, st, dur) => { const p = document.getElementById(id); const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L * (1 - eio(P(t, st, dur))); };
  d('lg1', a + .1, .5); d('lg3', a + .5, .3); d('lg5', a + 1.3, .45);
  document.getElementById('lg1f').setAttribute('opacity', P(t, a + .6, .3)); document.getElementById('lg2').style.opacity = P(t, a + .55, .15); document.getElementById('lg4').setAttribute('opacity', P(t, a + .8, .2));
  document.getElementById('lgt').style.clipPath = `inset(0 ${(1 - eo(P(t, a + .7, .6))) * 100}% 0 0)`;
  document.getElementById('lgb').style.opacity = P(t, a + 1.4, .4);
}
function scene(t) {
  if (t < 8.6) {
    draw('s1table', t, 1.6, .6); fl('s1table', t, 3);
    if (t >= 3.0) { pop('s1papers', t, 3.0, .5, { s: .2, r: 30 }); IT.s1papers.style.translate = `${Math.sin(t * 2.4) * 14}px ${Math.cos(t * 3) * 10}px`; IT.s1papers.style.rotate = `${Math.sin(t * 3) * 6}deg`; }
    draw('s1kitchen', t, 4.3, .55); fl('s1kitchen', t, 4, 1.4);
    if (t >= 6.1) { ['s1table', 's1kitchen'].forEach(i => out(i, t, 6.1)); pop('s1pile', t, 6.25, .5, { y: 80 }); IT.s1pile.style.rotate = `${Math.sin(t * 8) * 1.4}deg`; }
    pop('s1q', t, 2.2, .4, { y: -30 }); IT.s1q.style.rotate = `${Math.sin(t * 5) * 12}deg`;
    pop('s1q2', t, 2.6, .4, { y: -30 }); IT.s1q2.style.rotate = `${Math.sin(t * 4 + 1) * 12}deg`;
  }
  else if (t < 12.1) {
    drawLogo(t, 8.75, 470, 470, .95); IT.logo.style.translate = `0 ${Math.sin(t * 2) * 6}px`;
    confetti(t - 8.8, 720, 700);
    if (t > 11.8) IT.logo.style.opacity = 1 - P(t, 11.8, .3);
  }
  else if (t < 20.8) {
    if (t < 15.69) { draw('s2table', t, 12.2, .6); fl('s2table', t, 3); }
    else { draw('s2scan', t, 15.7, .5); fl('s2scan', t, 5); const k = P(t, 17.3, .5); if (k > 0 && k < 1) { const e = IT.s2tap; e.style.display = 'block'; e.style.opacity = 1 - k; e.style.transform = `scale(${.3 + k * 1.4})`; e.style.transformOrigin = '50% 50%'; }
      pop('s2ok', t, 17.9, .4, { y: 30, s: .4 }); if (t > 19.1) out('s2ok', t, 19.1); pop('s2noapp', t, 19.2, .45, { s: .2, sq: .25 }); }
  }
  else if (t < 28.5) {
    draw('s3phone', t, 21.0, .5); fl('s3phone', t, 4);
    draw('s3kitchen', t, 21.3, .55, { nb: true }); fl('s3kitchen', t, 3, 1.3);
    const L = IT.s3line; if (t > 21.9) { L.style.display = 'block'; L.style.clipPath = 'none'; L.style.transform = 'none'; L.style.opacity = 1; const p = document.getElementById('s3path'); const len = p.getTotalLength(); p.style.strokeDasharray = '20 16'; p.style.strokeDashoffset = -t * 70;
      const kk = P(t, 22.1, 1.2); const pt = p.getPointAtLength(len * kk); const dt = document.getElementById('s3dot'); dt.setAttribute('cx', pt.x); dt.setAttribute('cy', pt.y); dt.style.opacity = kk < 1 ? 1 : 0; }
    pop('s3new', t, 23.3, .4, { y: 30, s: .4 }); if (t > 25.2) out('s3new', t, 25.2); pop('s3team', t, 25.4, .4, { y: 30, s: .4 });
  }
  else if (t < 36.95) {
    if (t < 33.6) { draw('s4waiter', t, 28.7, .75, { nb: true }); fl('s4waiter', t, 4, 1.3); }
    else { pop('s4order', t, 33.65, .45, { y: 60, s: .8, sq: .06 }); fl('s4order', t, 4, 1.3); pop('s4bill', t, 35.2, .45, { y: -40, s: .3, r: -12 }); IT.s4bill.style.rotate = `${Math.sin(t * 2) * 3}deg`; }
  }
  else if (t < 46.5) {
    if (t < 41.45) { draw('s5dash', t, 37.2, .75, { nb: true }); fl('s5dash', t, 4, 1.3); pop('s5up', t, 39.6, .4, { y: 30, s: .4 }); fl('s5up', t, 6, 2); }
    else { pop('s5owner', t, 41.55, .5, { y: 140, s: .4, r: -10 }); fl('s5owner', t, 6); IT.s5owner.style.rotate = `${Math.sin(t * 1.4) * 2}deg`; pop('s5all', t, 42.0, .45, { y: 30, s: .4 }); fl('s5all', t, 5, 2); }
  }
  else {
    const n = ICONS.length;
    ICONS.forEach((_, i) => { const el = IT['ic' + i], ang = i / n * Math.PI * 2 - Math.PI / 2, R = 360; const kIn = eb(P(t, 46.6 + i * .1, .45)), kC = eio(P(t, 48.3, .7));
      if (t > 49.1) return; el.style.display = 'block'; el.style.opacity = cl(kIn * 3);
      const cx = 540 + Math.cos(ang) * R * (1 - kC), cy = 720 + Math.sin(ang) * R * .9 * (1 - kC);
      el.style.left = (cx - 115) + 'px'; el.style.top = (cy - 90) + 'px'; el.style.transform = `scale(${lerp(.2, 1, kIn) * (1 - .8 * kC)}) rotate(${Math.sin(t * 3 + i) * 5}deg)`; });
    confetti(t - 49.0, 540, 640);
    drawLogo(t, 49.0, 380, 280, 1);
    if (t > 52.3) { const k = eio(P(t, 52.3, .5)); IT.logo.style.translate = `${10 * k}px ${-20 * k}px`; }
    pop('tag', t, 51.0, .5, { y: 40, s: .5 }); if (t > 52.3) { const k = eio(P(t, 52.3, .5)); IT.tag.style.transform = `translate(${10 * k}px, ${-10 * k}px)`; }
    if (t > 53.74) { const k = Math.sin(P(t, 53.74, .4) * Math.PI); IT.logo.style.scale = 1 + .08 * k; }
  }
}
