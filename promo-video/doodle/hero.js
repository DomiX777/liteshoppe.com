// Polished original mascot. HERO.draw(design, state) -> svg markup (viewBox 0 0 320 760)
(function () {
  const INK = '#1d2130';
  const S = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const H = window.HERO = {};
  H.POSES = {
    idle: { L: [-10, 6], R: [10, -6] }, hips: { L: [-40, 96], R: [40, -96] }, wave: { L: [-10, 6], R: [150, 26] },
    point: { L: [-10, 6], R: [96, -4] }, pointUp: { L: [-10, 6], R: [130, 6] }, present: { L: [-10, 6], R: [68, 34] },
    shrug: { L: [-60, -92], R: [60, 92] }, stress: { L: [-150, -45], R: [150, 45] }, cheer: { L: [-150, -14], R: [150, 14] },
    think: { L: [-40, 96], R: [30, 146] }, thumbs: { L: [-40, 96], R: [44, 102] }, explain: { L: [-30, 70], R: [36, -80] },
  };
  function limb(x1, y1, x2, y2, w, fill) { return `<path d="M${x1} ${y1} L${x2} ${y2}" ${S(w + 11)}/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`; }
  function arm(sx, sy, a, b, d) {
    const up = 96, lo = 88, r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180;
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up, hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    const f = n => n.toFixed(1);
    const cuffX = ex + Math.sin(r2) * 14, cuffY = ey + Math.cos(r2) * 14;
    const sleeve = d.short ? limb(sx, sy, f(sx + Math.sin(r1) * 52), f(sy + Math.cos(r1) * 52), 40, d.shirt) : limb(sx, sy, f(ex), f(ey), 36, d.jacket || d.shirt);
    const fore = d.short ? limb(f(sx + Math.sin(r1) * 50), f(sy + Math.cos(r1) * 50), f(ex), f(ey), 24, d.skin) + limb(f(ex), f(ey), f(hx), f(hy), 23, d.skin) : limb(f(ex), f(ey), f(hx), f(hy), 23, d.skin) + `<path d="M${f(ex)} ${f(ey)} L${f(cuffX)} ${f(cuffY)}" ${S(44)}/><path d="M${f(ex)} ${f(ey)} L${f(cuffX)} ${f(cuffY)}" stroke="${d.jacket || d.shirt}" stroke-width="33" stroke-linecap="round"/>`;
    return `${fore}${sleeve}<circle cx="${f(hx)}" cy="${f(hy)}" r="19" fill="${d.skin}" ${S(6)}/><path d="M${f(hx - 8)} ${f(hy - 2)} q6 -10 14 -4" fill="none" ${S(4)}/>`;
  }
  const HAIR = {
    quiff: c => `<path d="M88 132 Q78 70 118 46 Q150 24 196 38 Q238 52 236 104 Q236 122 230 132 Q224 100 206 92 Q214 78 196 70 Q170 86 136 80 Q108 84 100 104 Q92 114 88 132 Z" fill="${c}" ${S(6)}/><path d="M128 52 Q160 36 196 50" fill="none" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/><path d="M110 74 Q140 60 168 66" fill="none" stroke="#000" stroke-width="3" opacity=".25"/>`,
    crop: c => `<path d="M88 128 Q82 60 160 50 Q238 60 232 128 Q224 98 206 92 Q160 80 114 92 Q96 98 88 128 Z" fill="${c}" ${S(6)}/><path d="M120 66 Q160 56 200 66" fill="none" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/>`,
    side: c => `<path d="M86 134 Q76 60 150 48 Q232 44 236 116 Q236 128 232 134 Q226 104 212 96 L150 90 Q160 66 140 64 Q108 70 100 100 Q92 112 86 134 Z" fill="${c}" ${S(6)}/><path d="M150 90 Q156 70 146 60" fill="none" ${S(4)}/><path d="M176 58 Q210 62 222 88" fill="none" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
    wave: c => `<path d="M86 134 Q72 64 126 46 Q164 30 206 44 Q244 64 234 132 Q226 104 212 100 Q214 84 196 84 Q186 70 166 80 Q150 70 136 84 Q114 80 106 98 Q92 108 86 134 Z" fill="${c}" ${S(6)}/><path d="M130 56 q14 -8 26 0 M172 52 q14 -6 26 4" fill="none" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
  };
  const MOUTH = {
    closed: `<path d="M140 196 Q160 210 180 195" fill="none" ${S(5)}/>`,
    mid: `<path d="M138 192 Q160 222 182 191 Q160 200 138 192 Z" fill="#6b2328" ${S(5)}/><path d="M150 208 Q160 203 171 207 Q161 215 150 208 Z" fill="#e8727a"/>`,
    wide: `<path d="M134 188 Q160 238 186 187 Q160 197 134 188 Z" fill="#6b2328" ${S(5)}/><path d="M140 191 Q160 198 180 190 L178 197 Q160 203 142 198 Z" fill="#fff"/><path d="M148 218 Q160 209 172 217 Q161 228 148 218 Z" fill="#e8727a"/>`,
    o: `<ellipse cx="160" cy="204" rx="12" ry="15" fill="#6b2328" ${S(5)}/>`,
    sad: `<path d="M142 208 Q160 194 178 208" fill="none" ${S(5)}/>`,
    sadOpen: `<path d="M140 210 Q160 186 180 210 Q160 218 140 210 Z" fill="#6b2328" ${S(5)}/>`,
    grin: `<path d="M134 188 Q160 230 186 187 Z" fill="#fff" ${S(5)}/>`,
  };
  H.draw = function (d, st = {}) {
    const p = st.pose || H.POSES.idle, mood = st.mood || 'happy', talk = st.mouth || 'closed';
    const sad = mood === 'sad', mk = sad ? (talk === 'closed' ? 'sad' : 'sadOpen') : (mood === 'grin' && talk === 'closed' ? 'grin' : talk);
    const skin = d.skin, shirt = d.shirt;
    const eyes = st.blink ? `<path d="M122 150 Q134 157 146 150 M174 150 Q186 157 198 150" fill="none" ${S(5)}/>`
      : (mood === 'grin' ? `<path d="M120 154 Q134 138 148 154 M172 154 Q186 138 200 154" fill="none" ${S(6)}/>`
      : `<path d="M120 146 Q134 136 148 146" fill="none" ${S(4)}/><path d="M172 146 Q186 136 200 146" fill="none" ${S(4)}/><ellipse cx="134" cy="152" rx="8" ry="10" fill="${INK}"/><ellipse cx="186" cy="152" rx="8" ry="10" fill="${INK}"/><circle cx="137" cy="148" r="3" fill="#fff"/><circle cx="189" cy="148" r="3" fill="#fff"/>`);
    const brows = sad ? `<path d="M118 130 Q132 128 148 120 M172 120 Q188 128 202 130" fill="none" stroke="${d.hairC}" stroke-width="8" stroke-linecap="round"/>`
      : `<path d="M118 128 Q132 118 148 124 M172 124 Q188 118 202 128" fill="none" stroke="${d.hairC}" stroke-width="8" stroke-linecap="round"/>`;
    const jump = st.jump;
    const legs = jump ? `${limb(140, 470, 118, 560, 32, d.pants)}${limb(118, 560, 136, 640, 30, d.pants)}${limb(180, 470, 212, 552, 32, d.pants)}${limb(212, 552, 196, 632, 30, d.pants)}<path d="M136 646 q-34 2 -40 -8 q2 -14 40 -12 Z M196 638 q34 2 40 -8 q-2 -14 -40 -12 Z" fill="${d.shoes}" ${S(6)}/>`
      : `${limb(144, 470, 138, 690, 34, d.pants)}${limb(178, 470, 184, 690, 34, d.pants)}<path d="M146 708 Q100 712 98 696 Q102 680 142 684 Z M176 708 Q222 712 224 696 Q220 680 180 684 Z" fill="${d.shoes}" ${S(6)}/>`;
    const torso = `<path d="M108 262 Q110 236 136 230 L184 230 Q210 236 212 262 L206 478 Q160 488 114 478 Z" fill="${shirt}" ${S(7)}/>
      <path d="M192 250 Q206 262 204 476 Q190 480 184 480 Q190 360 180 240 Z" fill="#000" opacity=".1"/>
      ${d.placket ? `<path d="M160 244 L160 476" ${S(3)}/>${[290, 340, 390, 440].map(y => `<circle cx="168" cy="${y}" r="4" fill="${INK}"/>`).join('')}` : ''}
      ${d.pocket ? `<path d="M120 300 L148 300 L148 330 Q134 336 120 330 Z" fill="none" ${S(4)}/>` : ''}
      <path d="M116 470 L204 470" stroke="${d.belt || INK}" stroke-width="12"/><rect x="152" y="462" width="18" height="16" rx="3" fill="#d7c48a" ${S(3)}/>`;
    const collar = d.collar === 'polo' ? `<path d="M136 230 L160 262 L184 230 L176 222 L160 240 L144 222 Z" fill="${d.collarC || shirt}" ${S(5)}/>`
      : d.collar === 'crew' ? `<path d="M138 230 Q160 250 182 230" fill="none" stroke="${d.collarC || shirt}" stroke-width="12"/><path d="M138 230 Q160 250 182 230" fill="none" ${S(4)}/>`
      : `<path d="M140 226 L160 252 L148 262 L130 236 Z M180 226 L160 252 L172 262 L190 236 Z" fill="${d.collarC || shirt}" ${S(5)}/>`;
    const jacket = d.jacket ? `<path d="M108 262 Q110 236 136 230 L146 230 L160 330 L146 478 L114 478 Z M212 262 Q210 236 184 230 L174 230 L160 330 L174 478 L206 478 Z" fill="${d.jacket}" ${S(6)}/><path d="M146 230 L160 330 L136 270 Z M174 230 L160 330 L184 270 Z" fill="${d.jacket}" ${S(5)}/>` : '';
    return `<g filter="url(#boil)">
      <ellipse cx="160" cy="712" rx="110" ry="12" fill="#000" opacity="${jump ? .05 : .12}"/>
      ${legs}${torso}${collar}${jacket}
      <path d="M146 210 L146 236 Q160 244 174 236 L174 210" fill="${skin}" ${S(6)}/>
      <path d="M92 148 Q76 148 78 168 Q82 186 98 182 M228 148 Q244 148 242 168 Q238 186 222 182" fill="${skin}" ${S(6)}/>
      <path d="M92 124 Q90 58 160 54 Q230 58 228 124 Q230 184 206 210 Q186 228 160 228 Q134 228 114 210 Q90 184 92 124 Z" fill="${skin}" ${S(7)}/>
      <path d="M206 150 Q214 196 190 220 Q210 212 220 180 Q226 150 216 128 Z" fill="#000" opacity=".07"/>
      ${HAIR[d.hair](d.hairC)}
      ${eyes}${brows}
      <path d="M162 156 Q154 178 160 184 Q168 188 174 180" fill="none" ${S(4)}/>
      <ellipse cx="122" cy="182" rx="11" ry="7" fill="#f2a08c" opacity=".35"/><ellipse cx="198" cy="182" rx="11" ry="7" fill="#f2a08c" opacity=".35"/>
      ${MOUTH[mk]}
      ${arm(116, 258, p.L[0], p.L[1], d)}${arm(204, 258, p.R[0], p.R[1], d)}
      ${sad && st.sweat ? `<path d="M232 110 Q244 130 232 142 Q220 130 232 110 Z" fill="#8fd0ff" ${S(4)}/>` : ''}
    </g>`;
  };
  H.lerpPose = (a, b, k) => ({ L: [a.L[0] + (b.L[0] - a.L[0]) * k, a.L[1] + (b.L[1] - a.L[1]) * k], R: [a.R[0] + (b.R[0] - a.R[0]) * k, a.R[1] + (b.R[1] - a.R[1]) * k] });
  H.DESIGNS = [
    { name: 'A · قميجة زرقا', skin: '#f7d9bd', shirt: '#5b8cff', collarC: '#5b8cff', placket: 1, pocket: 1, pants: '#2c3a5e', shoes: '#5a3a24', hair: 'quiff', hairC: '#2a2320' },
    { name: 'B · پول كحل', skin: '#eac4a0', shirt: '#1f2f5c', collar: 'polo', collarC: '#ffc83d', pants: '#d8cdb5', shoes: '#3b2a20', hair: 'crop', hairC: '#1d2130', short: 1 },
    { name: 'C · جاكيطة', skin: '#f2cfae', shirt: '#ffffff', collarC: '#ffffff', jacket: '#3a4a6b', pants: '#1f2f5c', shoes: '#1d2130', hair: 'side', hairC: '#3b2a20' },
    { name: 'D · تيشورت أصفر', skin: '#e3b892', shirt: '#ffc83d', collar: 'crew', collarC: '#e0a800', pants: '#3b4a6b', shoes: '#ffffff', hair: 'wave', hairC: '#1d2130', short: 1 },
  ];
})();
