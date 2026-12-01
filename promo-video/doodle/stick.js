// Adult stick-figure mascot (doodle explainer style). STICK.draw(design, state) viewBox 0 0 300 760
(function () {
  const INK = '#1d2130';
  const S = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const K = window.STICK = {};
  K.POSES = {
    idle: { L: [-10, 6], R: [10, -6] }, hips: { L: [-44, 104], R: [44, -104] }, wave: { L: [-44, 104], R: [150, 26] },
    point: { L: [-44, 104], R: [100, -8] }, pointUp: { L: [-44, 104], R: [134, 2] }, present: { L: [-10, 6], R: [72, 30] },
    shrug: { L: [-64, -96], R: [64, 96] }, stress: { L: [-152, -50], R: [152, 50] }, cheer: { L: [-152, -16], R: [152, 16] },
    think: { L: [-44, 104], R: [32, 150] }, thumbs: { L: [-44, 104], R: [46, 106] },
    explain: { L: [-58, 70], R: [58, -70] }, open: { L: [-70, 40], R: [70, -40] },
  };
  const M = {
    closed: `<path d="M132 124 Q150 138 168 124" fill="none" ${S(5)}/>`,
    mid: `<path d="M131 120 Q150 148 169 119 Q150 128 131 120 Z" fill="${INK}" ${S(5)}/>`,
    wide: `<path d="M128 117 Q150 162 172 116 Q150 126 128 117 Z" fill="${INK}" ${S(5)}/><path d="M138 142 Q150 134 162 141 Q150 152 138 142 Z" fill="#e8727a"/>`,
    o: `<ellipse cx="150" cy="130" rx="10" ry="13" fill="${INK}"/>`,
    sad: `<path d="M134 134 Q150 120 166 134" fill="none" ${S(5)}/>`,
    sadOpen: `<path d="M132 136 Q150 114 168 136 Q150 142 132 136 Z" fill="${INK}" ${S(5)}/>`,
  };
  const HAIR = {
    messy: c => `<path d="M94 92 Q90 52 116 40 L112 26 L132 34 L140 20 L154 32 L170 20 L176 36 L196 30 L192 48 Q212 62 206 92 Q196 70 178 68 Q160 58 140 66 Q114 64 94 92 Z" fill="${c}" ${S(6)}/><path d="M116 52 l10 -10 M146 44 l8 -12 M172 48 l12 -10" ${S(3)}/>`,
    swept: c => `<path d="M94 94 Q86 46 140 36 Q198 30 208 74 Q212 88 206 96 Q200 74 182 70 Q150 72 122 62 Q104 70 94 94 Z" fill="${c}" ${S(6)}/><path d="M122 62 Q150 44 190 50" fill="none" ${S(3)}/>`,
    tufts: c => `<path d="M94 92 Q88 50 124 40 Q118 28 136 32 Q146 18 160 30 Q176 22 182 38 Q210 48 206 92 Q198 70 182 70 Q170 60 156 68 Q140 58 126 70 Q106 70 94 92 Z" fill="${c}" ${S(6)}/>`,
  };
  K.draw = function (d, st = {}) {
    const p = st.pose || K.POSES.idle, mood = st.mood || 'happy', talk = st.mouth || 'closed';
    const sad = mood === 'sad', mk = sad ? (talk === 'closed' ? 'sad' : 'sadOpen') : talk;
    const arm = (sx, sy, a, b) => {
      const up = 104, lo = 98, r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180, f = n => n.toFixed(1);
      const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up, hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
      const s1x = sx + Math.sin(r1) * 46, s1y = sy + Math.cos(r1) * 46;
      return `<path d="M${sx} ${sy} L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}" fill="none" ${S(6)}/>
        <path d="M${sx} ${sy} L${f(s1x)} ${f(s1y)}" ${S(46)}/><path d="M${sx} ${sy} L${f(s1x)} ${f(s1y)}" stroke="${d.tee}" stroke-width="38" stroke-linecap="round"/><path d="M${sx} ${sy} L${f(s1x)} ${f(s1y)}" stroke="url(#stH)" stroke-width="38" stroke-linecap="round"/>
        <circle cx="${f(hx)}" cy="${f(hy)}" r="11" fill="#fff" ${S(5)}/>`;
    };
    const eyes = st.blink ? `<path d="M124 96 L138 96 M162 96 L176 96" ${S(5)}/>` : `<ellipse cx="131" cy="94" rx="6" ry="9" fill="${INK}"/><ellipse cx="169" cy="94" rx="6" ry="9" fill="${INK}"/>`;
    const brows = sad ? `<path d="M120 78 Q130 80 140 72 M160 72 Q170 80 180 78" fill="none" ${S(5)}/>` : `<path d="M120 76 Q130 70 140 74 M160 74 Q170 70 180 76" fill="none" ${S(5)}/>`;
    const legs = st.jump ? `<path d="M138 430 L114 540 L136 640 M162 430 L196 530 L176 630" fill="none" ${S(6)}/><path d="M136 640 l-28 2 M176 630 l28 0" ${S(9)}/>`
      : `<path d="M138 430 L126 712 M162 430 L174 712" fill="none" ${S(6)}/><path d="M126 712 l-28 3 M174 712 l28 3" ${S(9)}/>`;
    return `<defs><pattern id="stH" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><line x1="0" y1="0" x2="0" y2="9" stroke="${d.hatch}" stroke-width="3" opacity=".75"/></pattern></defs>
    <g filter="url(#boil)">
      <ellipse cx="150" cy="720" rx="80" ry="9" fill="#000" opacity="${st.jump ? .05 : .1}"/>${legs}
      <path d="M150 150 L150 178" ${S(6)}/>
      <path d="M116 192 Q122 178 140 176 Q150 186 160 176 Q178 178 184 192 L188 434 L112 434 Z" fill="${d.tee}" ${S(6)}/>
      <path d="M116 192 Q122 178 140 176 Q150 186 160 176 Q178 178 184 192 L188 434 L112 434 Z" fill="url(#stH)"/>
      ${d.collar ? `<path d="M140 176 Q150 194 160 176" fill="none" stroke="${d.collar}" stroke-width="8" stroke-linecap="round"/>` : ''}
      ${d.logo ? `<circle cx="168" cy="216" r="9" fill="#fff" ${S(3)}/><circle cx="168" cy="216" r="4" fill="${d.collar || '#ffc83d'}"/>` : ''}
      <circle cx="150" cy="96" r="56" fill="#fff" ${S(6)}/>
      ${HAIR[d.hair](d.hairC)}
      ${eyes}${brows}${M[mk]}
      ${arm(120, 200, p.L[0], p.L[1])}${arm(180, 200, p.R[0], p.R[1])}
      ${sad && st.sweat ? `<path d="M208 70 Q218 86 208 96 Q198 86 208 70 Z" fill="#8fd0ff" ${S(3)}/>` : ''}
    </g>`;
  };
  K.lerpPose = (a, b, k) => ({ L: [a.L[0] + (b.L[0] - a.L[0]) * k, a.L[1] + (b.L[1] - a.L[1]) * k], R: [a.R[0] + (b.R[0] - a.R[0]) * k, a.R[1] + (b.R[1] - a.R[1]) * k] });
  K.DESIGNS = [
    { name: '1', tee: '#c9d6f2', hatch: '#2c4a9c', hair: 'messy', hairC: '#26304d', collar: '#ffc83d', logo: 1 },
    { name: '2', tee: '#d7e8ff', hatch: '#1f2f5c', hair: 'swept', hairC: '#1d2130', collar: '#1f2f5c' },
    { name: '3', tee: '#ffe7a8', hatch: '#c08a00', hair: 'tufts', hairC: '#3b2a20', collar: '#1f2f5c', logo: 1 },
  ];
})();
