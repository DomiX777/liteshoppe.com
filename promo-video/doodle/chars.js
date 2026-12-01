// Many original rigged doodle characters. CH.draw(design, state)
(function () {
  const INK = '#1d2130';
  const S = (w = 7) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const C = window.CH = {};
  const hatch = (id, col, rot = -50) => `<pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><line x1="0" y1="0" x2="0" y2="10" stroke="${col}" stroke-width="3" opacity=".5"/></pattern>`;
  C.POSES = {
    idle: { L: [-12, 8], R: [12, -8] }, hips: { L: [-42, 100], R: [42, -100] }, wave: { L: [-42, 100], R: [150, 28] },
    point: { L: [-42, 100], R: [98, -6] }, pointUp: { L: [-42, 100], R: [132, 4] }, present: { L: [-12, 8], R: [70, 32] },
    shrug: { L: [-64, -96], R: [64, 96] }, stress: { L: [-150, -47], R: [150, 47] }, cheer: { L: [-152, -16], R: [152, 16] },
    think: { L: [-42, 100], R: [34, 148] }, thumbs: { L: [-42, 100], R: [48, 104] },
  };
  const M = {
    closed: `<path d="M128 170 Q150 188 172 170" fill="none" ${S(6)}/>`,
    mid: `<path d="M126 166 Q150 200 174 165 Q150 176 126 166 Z" fill="#4a1f22" ${S(6)}/><path d="M140 186 Q150 180 162 186 Q151 194 140 186 Z" fill="#e8727a"/>`,
    wide: `<path d="M122 162 Q150 222 178 160 Q150 172 122 162 Z" fill="#4a1f22" ${S(6)}/><path d="M138 198 Q150 188 164 197 Q151 210 138 198 Z" fill="#e8727a"/><path d="M128 166 Q150 174 172 164" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    sad: `<path d="M130 184 Q150 166 170 184" fill="none" ${S(6)}/>`,
  };
  function arm(sx, sy, a, b, sleeve, long) {
    const up = 98, lo = 92, r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180;
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up, hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    const L1 = long ? up : 40, s1x = sx + Math.sin(r1) * L1, s1y = sy + Math.cos(r1) * L1;
    const s2 = long ? `<path d="M${ex.toFixed(1)} ${ey.toFixed(1)} L${(ex + Math.sin(r2) * 62).toFixed(1)} ${(ey + Math.cos(r2) * 62).toFixed(1)}" ${S(40)}/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)} L${(ex + Math.sin(r2) * 62).toFixed(1)} ${(ey + Math.cos(r2) * 62).toFixed(1)}" stroke="${sleeve}" stroke-width="30" stroke-linecap="round"/>` : '';
    return `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" ${S(7)}/>
      <path d="M${sx} ${sy} L${s1x.toFixed(1)} ${s1y.toFixed(1)}" ${S(46)} stroke-linecap="round"/><path d="M${sx} ${sy} L${s1x.toFixed(1)} ${s1y.toFixed(1)}" stroke="${sleeve}" stroke-width="35" stroke-linecap="round"/>${s2}
      <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="14" fill="#fff" ${S(6)}/>`;
  }
  const HAIR = {
    curly: c => { let g = ''; for (let a = 190; a <= 350; a += 16) { const r = a * Math.PI / 180; g += `<circle cx="${(150 + Math.cos(r) * 70).toFixed(0)}" cy="${(124 + Math.sin(r) * 70).toFixed(0)}" r="24"/>`; } return `<g fill="${c}" ${S(6)}>${g}<circle cx="108" cy="86" r="20"/><circle cx="132" cy="78" r="20"/><circle cx="158" cy="78" r="20"/><circle cx="184" cy="86" r="20"/></g><path d="M86 112 Q150 30 214 112 Q150 70 86 112 Z" fill="${c}"/>`; },
    quiff: c => `<path d="M78 126 Q70 70 110 52 Q130 20 176 30 Q214 38 222 76 Q230 100 222 124 Q214 96 196 92 Q178 84 158 94 Q132 78 108 96 Q90 106 78 126 Z" fill="${c}" ${S(6)}/><path d="M120 52 Q150 34 184 44" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/>`,
    sidepart: c => `<path d="M76 130 Q70 64 130 52 Q190 44 220 80 Q228 104 222 126 Q212 100 184 96 L120 92 Q96 98 86 112 Z" fill="${c}" ${S(6)}/><path d="M120 92 Q128 66 150 56" fill="none" ${S(4)}/>`,
    ponytail: c => `<path d="M220 110 Q262 120 256 190 Q248 232 230 236 Q242 190 222 150 Z" fill="${c}" ${S(6)}/><path d="M76 140 Q66 60 140 50 Q214 46 224 120 Q206 96 170 92 Q130 92 106 108 Q86 120 76 140 Z" fill="${c}" ${S(6)}/><circle cx="224" cy="122" r="10" fill="#ff7a7a" ${S(4)}/>`,
    bun: c => `<circle cx="150" cy="44" r="30" fill="${c}" ${S(6)}/><path d="M76 134 Q70 68 150 58 Q230 68 224 134 Q210 98 150 96 Q90 98 76 134 Z" fill="${c}" ${S(6)}/>`,
    long: c => `<path d="M74 140 Q60 60 150 50 Q240 60 226 140 L236 250 Q206 258 200 200 Q212 120 150 104 Q88 120 100 200 Q94 258 64 250 Z" fill="${c}" ${S(6)}/>`,
    bald: c => `<path d="M96 96 Q120 74 140 72" fill="none" stroke="#fff" stroke-width="6" opacity=".8" stroke-linecap="round"/>`,
    short: c => `<path d="M78 120 Q72 60 150 54 Q228 60 222 120 Q214 92 190 86 Q150 80 110 86 Q86 92 78 120 Z" fill="${c}" ${S(6)}/>`,
    messy: c => `<path d="M78 124 Q70 70 104 58 L100 44 L122 52 L130 36 L146 50 L164 36 L172 52 L196 46 L194 62 Q228 76 222 124 Q208 96 186 94 Q160 84 132 92 Q100 92 78 124 Z" fill="${c}" ${S(6)}/>`,
    wavy: c => `<path d="M76 130 Q64 70 112 52 Q150 36 192 50 Q234 70 224 130 Q216 104 200 100 Q196 86 178 92 Q162 80 146 92 Q128 84 116 98 Q96 98 90 114 Z" fill="${c}" ${S(6)}/>`,
    bob: c => `<path d="M70 190 Q56 60 150 52 Q244 60 230 190 Q216 196 206 186 L210 130 Q190 96 150 96 Q110 96 90 130 L94 186 Q84 196 70 190 Z" fill="${c}" ${S(6)}/>`,
    spiky: c => `<path d="M80 128 L72 98 L92 100 L88 66 L112 80 L116 44 L136 68 L150 36 L164 66 L186 44 L188 80 L212 66 L208 100 L228 98 L220 128 Q200 100 150 96 Q100 100 80 128 Z" fill="${c}" ${S(6)}/>`,
  };
  const HAT = {
    chef: `<path d="M96 70 Q70 40 98 22 Q108 -6 140 2 Q162 -16 186 4 Q218 4 214 36 Q232 56 206 72 Z" fill="#fff" ${S(6)}/><rect x="96" y="66" width="110" height="28" rx="6" fill="#fff" ${S(6)}/>`,
    cap: `<path d="M80 108 Q80 48 150 46 Q220 48 220 108 Z" fill="#e5484d" ${S(6)}/><path d="M80 104 Q40 108 34 120 Q60 124 92 114 Z" fill="#e5484d" ${S(6)}/><circle cx="150" cy="48" r="7" fill="#fff" ${S(4)}/>`,
    hijab: c => `<path d="M60 150 Q50 40 150 38 Q250 40 240 150 Q246 230 196 250 L104 250 Q54 230 60 150 Z" fill="${c}" ${S(6)}/><path d="M60 150 Q50 40 150 38 Q250 40 240 150 Q246 230 196 250 L104 250 Q54 230 60 150 Z" fill="url(#hH)"/>`,
  };
  C.draw = function (d, st = {}) {
    const p = st.pose || C.POSES.wave, mo = st.mouth || 'mid';
    const tee = d.tee, sl = d.sleeve || tee, hairC = d.hairC || '#26304d', skin = d.skin || '#fff';
    const eyes = d.mature ? (st.blink ? `<path d="M110 128 Q122 134 134 128 M166 128 Q178 134 190 128" fill="none" ${S(6)}/>` : `<ellipse cx="122" cy="126" rx="7" ry="9" fill="${INK}"/><ellipse cx="178" cy="126" rx="7" ry="9" fill="${INK}"/><path d="M150 132 Q144 156 152 160 Q158 162 162 156" fill="none" ${S(5)}/>`) : st.blink ? `<path d="M110 124 Q122 132 134 124 M166 124 Q178 132 190 124" fill="none" ${S(6)}/>` : `<ellipse cx="122" cy="122" rx="9" ry="13" fill="${INK}"/><ellipse cx="178" cy="122" rx="9" ry="13" fill="${INK}"/><circle cx="125" cy="117" r="3" fill="#fff"/><circle cx="181" cy="117" r="3" fill="#fff"/>`;
    const lashes = d.female ? `<path d="M108 112 l-8 -6 M192 112 l8 -6" ${S(4)}/>` : '';
    const glasses = d.glasses ? `<circle cx="122" cy="122" r="22" fill="none" ${S(5)}/><circle cx="178" cy="122" r="22" fill="none" ${S(5)}/><path d="M144 122 L156 122" ${S(5)}/>` : '';
    const beard = d.beard && d.mature ? `<path d="M84 140 Q86 214 150 222 Q214 214 216 140 Q206 178 186 176 Q166 166 150 172 Q134 166 114 176 Q94 178 84 140 Z" fill="${hairC}" ${S(5)}/>` : d.beard ? `<path d="M80 140 Q86 214 150 216 Q214 214 220 140 Q208 176 184 172 Q164 160 150 166 Q136 160 116 172 Q92 176 80 140 Z" fill="${hairC}" ${S(5)}/>` : '';
    const mus = d.mustache ? `<path d="M122 160 Q136 148 150 158 Q164 148 178 160 Q168 170 150 164 Q132 170 122 160 Z" fill="${hairC}" ${S(4)}/>` : '';
    const cheeks = d.female ? `<circle cx="104" cy="150" r="11" fill="#ffb3b3" opacity=".6"/><circle cx="196" cy="150" r="11" fill="#ffb3b3" opacity=".6"/>` : '';
    const brows = d.mature ? `<path d="M104 104 Q120 96 138 102 M162 102 Q180 96 196 104" fill="none" stroke="${hairC}" stroke-width="9" stroke-linecap="round"/>` : `<path d="M106 98 Q120 90 136 96 M164 96 Q180 90 194 98" fill="none" ${S(6)}/>`;
    const body = d.dress ? `<path d="M114 228 Q118 212 138 208 Q150 222 162 208 Q182 212 186 228 L214 520 L86 520 Z" fill="${tee}" ${S(7)}/><path d="M114 228 Q118 212 138 208 Q150 222 162 208 Q182 212 186 228 L214 520 L86 520 Z" fill="url(#hT)"/>`
      : `<path d="M114 228 Q118 212 138 208 Q150 222 162 208 Q182 212 186 228 L192 476 L108 476 Z" fill="${tee}" ${S(7)}/><path d="M114 228 Q118 212 138 208 Q150 222 162 208 Q182 212 186 228 L192 476 L108 476 Z" fill="url(#hT)"/>`;
    const collar = d.collar ? `<path d="M136 208 Q150 232 164 208" fill="none" stroke="${d.collar}" stroke-width="10" stroke-linecap="round"/>` : '';
    const blazer = d.blazer ? `<path d="M114 228 Q118 212 138 208 L150 300 L162 208 Q182 212 186 228 L192 476 L160 476 L150 330 L140 476 L108 476 Z" fill="${d.blazer}" ${S(7)}/><path d="M138 208 L150 300 L128 250 Z M162 208 L150 300 L172 250 Z" fill="${d.blazer}" ${S(5)}/>` : '';
    const shirtCol = d.shirt ? `<path d="M132 204 L150 226 L140 236 L126 214 Z M168 204 L150 226 L160 236 L174 214 Z" fill="${d.shirt}" ${S(5)}/>` : '';
    const tie = d.tie ? `<path d="M138 212 L162 212 L156 226 L166 320 L150 340 L134 320 L144 226 Z" fill="${d.tie}" ${S(5)}/><path d="M128 206 L150 236 L172 206" fill="#fff" ${S(5)}/>` : '';
    const jacketBtn = d.chefJacket ? `<path d="M150 216 L150 470" ${S(4)}/>${[260, 310, 360, 410].map(y => `<circle cx="136" cy="${y}" r="5" fill="${INK}"/><circle cx="164" cy="${y}" r="5" fill="${INK}"/>`).join('')}` : '';
    const apron = d.apron ? `<path d="M126 290 L174 290 L178 360 Q196 362 200 372 L206 540 L94 540 L100 372 Q104 362 122 360 Z" fill="${d.apron}" ${S(6)}/><path d="M126 290 L174 290 L178 360 Q196 362 200 372 L206 540 L94 540 L100 372 Q104 362 122 360 Z" fill="url(#hA)"/><path d="M128 292 L138 214 M172 292 L162 214" stroke="${d.strap || '#ffc83d'}" stroke-width="7" stroke-linecap="round"/><path d="M122 430 L178 430 L176 470 Q150 480 124 470 Z" fill="none" stroke="${d.strap || '#ffc83d'}" stroke-width="5"/>` : '';
    const hood = d.hood ? `<path d="M100 214 Q150 250 200 214 Q196 236 150 246 Q104 236 100 214 Z" fill="${tee}" ${S(5)}/><path d="M140 240 L136 300 M160 240 L164 300" ${S(4)}/><path d="M118 400 L182 400 L176 450 L124 450 Z" fill="none" ${S(4)}/>` : '';
    const legs = (d.pants ? `<path d="M136 470 L126 650 M164 470 L174 650" fill="none" ${S(40)}/><path d="M136 470 L126 650 M164 470 L174 650" fill="none" stroke="${d.pants}" stroke-width="30" stroke-linecap="round"/><path d="M110 470 L190 470" stroke="${d.pants}" stroke-width="30"/>` : `<path d="M136 476 L126 664 M164 476 L174 664" fill="none" ${S(7)}/>`) + `<path d="M126 664 l-30 4 M174 664 l30 4" ${S(12)}/>`;
    const hair = (d.hair ? HAIR[d.hair](hairC) : '') + (d.grey ? `<path d="M80 120 Q78 100 86 92 M220 120 Q222 100 214 92" fill="none" stroke="#c9ced8" stroke-width="8" stroke-linecap="round"/>` : '');
    const hat = d.hat === 'hijab' ? HAT.hijab(d.hijabC) : (d.hat ? HAT[d.hat] : '');
    const earring = d.earring ? `<circle cx="80" cy="160" r="6" fill="#ffc83d" ${S(3)}/><circle cx="220" cy="160" r="6" fill="#ffc83d" ${S(3)}/>` : '';
    return `<defs>${hatch('hT', d.hatch || '#1d2f66')}${hatch('hA', '#0d1530', -40)}${hatch('hH', '#3b1f4f', 40)}</defs><g filter="url(#boil)">
      <ellipse cx="150" cy="676" rx="96" ry="11" fill="#000" opacity=".1"/>${legs}
      ${d.hat === 'hijab' ? HAT.hijab(d.hijabC) : ''}
      ${body}${collar}${blazer}${shirtCol}${tie}${jacketBtn}${hood}${apron}
      <path d="M150 196 L150 212" ${S(7)}/>
      ${d.hair === 'ponytail' || d.hair === 'long' ? hair : ''}
      ${d.mature ? `<path d="M84 106 L80 132 Q76 128 72 140 Q74 158 86 160 M216 106 L220 132 Q224 128 228 140 Q226 158 214 160" fill="${skin}" ${S(6)}/><path d="M78 110 Q76 40 150 40 Q224 40 222 110 Q224 176 196 200 Q172 216 150 216 Q128 216 104 200 Q76 176 78 110 Z" fill="${skin}" ${S(7)}/>` : `<circle cx="150" cy="130" r="74" fill="${skin}" ${S(7)}/>`}
      ${d.hat === 'hijab' ? `<path d="M78 104 Q84 50 150 50 Q216 50 222 104 Q150 84 78 104 Z" fill="${d.hijabC}" ${S(6)}/>` : ''}
      ${d.hair && d.hair !== 'ponytail' && d.hair !== 'long' ? (d.mature ? `<g transform="translate(150 0) scale(1.04 1) translate(-150 -16)">${hair}</g>` : hair) : ''}${d.hair === 'ponytail' || d.hair === 'long' ? `<path d="M76 140 Q66 60 140 50 Q214 46 224 120 Q206 96 170 92 Q130 92 106 108 Q86 120 76 140 Z" fill="${hairC}" ${S(6)}/>` : ''}
      ${d.hat && d.hat !== 'hijab' ? hat : ''}${earring}
      ${arm(118, 246, p.L[0], p.L[1], sl, d.longSleeve)}${arm(182, 246, p.R[0], p.R[1], sl, d.longSleeve)}
      ${beard}${cheeks}${eyes}${lashes}${glasses}${brows}${mus}${d.mature ? `<g transform="translate(0 ${d.beard ? 14 : 10})">${M[mo]}</g>` : M[mo]}${d.stubble ? `<path d="M96 176 Q150 236 204 176" fill="none" stroke="${hairC}" stroke-width="3" stroke-dasharray="2 6" opacity=".7"/>` : ''}
    </g>`;
  };
  C.DESIGNS = [
    { name: '1 · سي محمد', mature: 1, tee: '#ffffff', hatch: '#9aa3b5', blazer: '#2c3a5e', shirt: '#ffffff', hair: 'sidepart', hairC: '#2a2320', beard: 1, pants: '#2c3a5e', longSleeve: 1, sleeve: '#2c3a5e' },
    { name: '2 · سي يوسف', mature: 1, tee: '#5b8cff', hatch: '#2a4fb0', shirt: '#5b8cff', hair: 'short', hairC: '#1d2130', stubble: 1, pants: '#3b4a6b', longSleeve: 1 },
    { name: '3 · سي رشيد', mature: 1, tee: '#ffffff', hatch: '#9aa3b5', shirt: '#ffffff', hair: 'wavy', hairC: '#3b2a20', glasses: 1, beard: 1, pants: '#2c3a5e', longSleeve: 1, tie: '#ffc83d' },
    { name: '4 · سي كريم', mature: 1, tee: '#1d2a4d', hatch: '#000', shirt: '#1d2a4d', hair: 'short', hairC: '#1d2130', mustache: 1, grey: 1, pants: '#9aa3b5' },
    { name: '5 · سي أنس', mature: 1, tee: '#e9e2d0', hatch: '#a89b7a', blazer: '#6b4a2b', shirt: '#ffffff', hair: 'wavy', hairC: '#1d2130', stubble: 1, pants: '#1f2f5c', longSleeve: 1, sleeve: '#6b4a2b' },
    { name: '6 · سي عادل', mature: 1, tee: '#4caf7d', hatch: '#2a7a50', shirt: '#4caf7d', hair: 'sidepart', hairC: '#1d2130', beard: 1, grey: 1, pants: '#2c3a5e' },
  ];
})();
