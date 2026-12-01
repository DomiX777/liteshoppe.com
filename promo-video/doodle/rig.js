// Cobrax original rigged doodle character. RIG.draw(state) -> svg inner markup (viewBox 0 0 300 720)
(function () {
  const INK = '#1d2130', TEE = '#3a5ba8', COL = '#ffc83d', APR = '#1f2f5c';
  const S = (w = 7) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const R = window.RIG = {};
  R.defs = `<defs>
    <pattern id="rgTee" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><line x1="0" y1="0" x2="0" y2="10" stroke="#1d2f66" stroke-width="3.2" opacity=".55"/></pattern>
    <pattern id="rgHair" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="7" stroke="#6b7894" stroke-width="2.2"/></pattern>
    <pattern id="rgApr" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><line x1="0" y1="0" x2="0" y2="8" stroke="#0d1530" stroke-width="2.6" opacity=".6"/></pattern>
  </defs>`;
  R.POSES = {
    idle:    { L: [-12, 8],    R: [12, -8] },
    hips:    { L: [-42, 100],  R: [42, -100] },
    wave:    { L: [-42, 100],  R: [150, 28] },
    point:   { L: [-42, 100],  R: [98, -6] },
    pointUp: { L: [-42, 100],  R: [132, 4] },
    present: { L: [-12, 8],    R: [70, 32] },
    shrug:   { L: [-64, -96],  R: [64, 96] },
    stress:  { L: [-150, -47], R: [150, 47] },
    cheer:   { L: [-152, -16], R: [152, 16] },
    think:   { L: [-42, 100],  R: [34, 148] },
    thumbs:  { L: [-42, 100],  R: [48, 104] },
    hold:    { L: [-30, -70],  R: [30, 70] },
  };
  function arm(sx, sy, a, b, extra) {
    const up = 98, lo = 92, r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180;
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up, hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    const s1x = sx + Math.sin(r1) * 40, s1y = sy + Math.cos(r1) * 40;
    return { svg: `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" ${S(7)}/>
      <path d="M${sx} ${sy} L${s1x.toFixed(1)} ${s1y.toFixed(1)}" ${S(46)} stroke-linecap="butt"/><path d="M${sx} ${sy} L${s1x.toFixed(1)} ${s1y.toFixed(1)}" stroke="${TEE}" stroke-width="35" stroke-linecap="butt"/><path d="M${sx} ${sy} L${s1x.toFixed(1)} ${s1y.toFixed(1)}" stroke="url(#rgTee)" stroke-width="35" stroke-linecap="butt"/>
      <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="14" fill="#fff" ${S(6)}/>${extra ? extra(hx, hy) : ''}`, hx, hy };
  }
  const MOUTH = {
    closed: `<path d="M128 170 Q150 188 172 170" fill="none" ${S(6)}/>`,
    mid: `<path d="M126 166 Q150 200 174 165 Q150 176 126 166 Z" fill="#4a1f22" ${S(6)}/><path d="M140 186 Q150 180 162 186 Q151 194 140 186 Z" fill="#e8727a"/>`,
    wide: `<path d="M122 162 Q150 222 178 160 Q150 172 122 162 Z" fill="#4a1f22" ${S(6)}/><path d="M138 198 Q150 188 164 197 Q151 210 138 198 Z" fill="#e8727a"/><path d="M128 166 Q150 174 172 164" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    o: `<ellipse cx="150" cy="178" rx="15" ry="19" fill="#4a1f22" ${S(6)}/>`,
    sad: `<path d="M130 184 Q150 166 170 184" fill="none" ${S(6)}/>`,
    sadOpen: `<path d="M128 186 Q150 158 172 186 Q150 196 128 186 Z" fill="#4a1f22" ${S(6)}/>`,
    grin: `<path d="M120 160 Q150 214 180 158 Z" fill="#fff" ${S(6)}/><path d="M124 166 L176 164" stroke="${INK}" stroke-width="3"/>`,
  };
  R.draw = function (st) {
    const p = st.pose || R.POSES.idle, mood = st.mood || 'happy', talk = st.mouth || 'closed';
    const sad = mood === 'sad';
    const mk = sad ? (talk === 'closed' ? 'sad' : 'sadOpen') : (mood === 'grin' && talk === 'closed' ? 'grin' : talk);
    const eyesClosed = st.blink;
    const eyes = eyesClosed ? `<path d="M110 124 Q122 132 134 124 M166 124 Q178 132 190 124" fill="none" ${S(6)}/>`
      : (mood === 'grin' ? `<path d="M108 128 Q121 112 134 128 M166 128 Q179 112 192 128" fill="none" ${S(6)}/>`
      : `<ellipse cx="122" cy="122" rx="9" ry="13" fill="${INK}"/><ellipse cx="178" cy="122" rx="9" ry="13" fill="${INK}"/><circle cx="125" cy="117" r="3" fill="#fff"/><circle cx="181" cy="117" r="3" fill="#fff"/>`);
    const brows = sad ? `<path d="M104 100 Q118 100 136 90 M164 90 Q182 100 196 100" fill="none" ${S(6)}/>` : (mood === 'surprise' ? `<path d="M106 88 Q120 78 136 86 M164 86 Q180 78 194 88" fill="none" ${S(6)}/>` : `<path d="M106 98 Q120 90 136 96 M164 96 Q180 90 194 98" fill="none" ${S(6)}/>`);
    const la = arm(118, 246, p.L[0], p.L[1]), ra = arm(182, 246, p.R[0], p.R[1], st.item);
    const legs = st.jump ? `<path d="M134 470 L104 560 L130 630 M166 470 L200 548 L178 624" fill="none" ${S(7)}/><path d="M130 630 l-28 4 M178 624 l28 0" ${S(9)}/>`
      : `<path d="M136 470 L126 664 M164 470 L174 664" fill="none" ${S(7)}/><path d="M126 664 l-30 4 M174 664 l30 4" ${S(10)}/>`;
    return `<g filter="url(#boil)">
      <ellipse cx="150" cy="676" rx="96" ry="11" fill="#000" opacity="${st.jump ? .05 : .1}"/>
      ${legs}
      <path d="M114 228 Q118 212 138 208 Q150 222 162 208 Q182 212 186 228 L192 476 L108 476 Z" fill="${TEE}" ${S(7)}/>
      <path d="M114 228 Q118 212 138 208 Q150 222 162 208 Q182 212 186 228 L192 476 L108 476 Z" fill="url(#rgTee)"/>
      <path d="M136 208 Q150 232 164 208" fill="none" stroke="${COL}" stroke-width="10" stroke-linecap="round"/><path d="M136 208 Q150 232 164 208" fill="none" ${S(4)}/>
      <path d="M126 290 L174 290 L178 360 Q196 362 200 372 L206 540 L94 540 L100 372 Q104 362 122 360 Z" fill="${APR}" ${S(6)}/><path d="M126 290 L174 290 L178 360 Q196 362 200 372 L206 540 L94 540 L100 372 Q104 362 122 360 Z" fill="url(#rgApr)"/>
      <path d="M128 292 L138 214 M172 292 L162 214" stroke="${COL}" stroke-width="7" stroke-linecap="round"/>
      <path d="M122 430 L178 430 L176 470 Q150 480 124 470 Z" fill="none" stroke="${COL}" stroke-width="5" stroke-linejoin="round"/><rect x="156" y="308" width="16" height="10" rx="2" fill="${COL}"/>
      <path d="M150 196 L150 212" ${S(7)}/>
      <circle cx="150" cy="130" r="74" fill="#fff" ${S(7)}/>
      <g fill="#26304d" stroke="#1d2130" stroke-width="6"><circle cx="81" cy="112" r="24"/><circle cx="87" cy="93" r="24"/><circle cx="98" cy="77" r="24"/><circle cx="113" cy="65" r="24"/><circle cx="131" cy="57" r="24"/><circle cx="150" cy="54" r="24"/><circle cx="169" cy="57" r="24"/><circle cx="187" cy="65" r="24"/><circle cx="202" cy="77" r="24"/><circle cx="213" cy="93" r="24"/><circle cx="219" cy="112" r="24"/><circle cx="108" cy="86" r="20"/><circle cx="132" cy="78" r="20"/><circle cx="158" cy="78" r="20"/><circle cx="184" cy="86" r="20"/></g>
      <path d="M86 112 Q150 30 214 112 Q150 70 86 112 Z" fill="#26304d"/>
      <g fill="none" stroke="#6b7894" stroke-width="3" stroke-linecap="round"><path d="M75 102 q8 -8 14 0"/><path d="M90 77 q8 -8 14 0"/><path d="M114 60 q8 -8 14 0"/><path d="M142 54 q8 -8 14 0"/><path d="M170 60 q8 -8 14 0"/><path d="M194 77 q8 -8 14 0"/><path d="M209 102 q8 -8 14 0"/></g>
      ${la.svg}${ra.svg}
      ${eyes}${brows}${MOUTH[mk] || MOUTH.closed}
      ${sad && st.sweat ? `<path d="M226 92 Q238 112 226 124 Q214 112 226 92 Z" fill="#8fd0ff" ${S(4)}/>` : ''}
    </g>`;
  };
  R.lerpPose = (a, b, k) => ({ L: [a.L[0] + (b.L[0] - a.L[0]) * k, a.L[1] + (b.L[1] - a.L[1]) * k], R: [a.R[0] + (b.R[0] - a.R[0]) * k, a.R[1] + (b.R[1] - a.R[1]) * k] });
})();
