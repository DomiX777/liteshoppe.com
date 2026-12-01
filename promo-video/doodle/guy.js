// Cobrax mascot recreated as rigged vector (white shirt, jeans, sneakers). GUY.draw(state) viewBox 0 0 320 820
(function () {
  const INK = '#1b1f2e', SKIN = '#fbe3cc', SHIRT = '#ffffff', JEAN = '#1f3470', YEL = '#ffc83d', HAIR = '#22283a';
  const S = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const G = window.GUY = {};
  G.defs = `<defs><pattern id="gJ" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="11" stroke="#a9b8e0" stroke-width="2.2" opacity=".55"/></pattern>
    <pattern id="gH" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><line x1="0" y1="0" x2="0" y2="8" stroke="#8c94a8" stroke-width="2" opacity=".7"/></pattern></defs>`;
  G.POSES = {
    idle: { L: [-8, 6], R: [8, -6] }, hips: { L: [-38, 96], R: [38, -96] }, wave: { L: [-8, 6], R: [152, 24] },
    point: { L: [-8, 6], R: [96, -4] }, pointUp: { L: [-8, 6], R: [130, 6] }, present: { L: [-8, 6], R: [66, 34] },
    shrug: { L: [-58, -92], R: [58, 92] }, stress: { L: [-150, -44], R: [150, 44] }, cheer: { L: [-150, -14], R: [150, 14] },
    think: { L: [-38, 96], R: [26, 150] }, thumbs: { L: [-38, 96], R: [44, 102] }, explain: { L: [-28, 66], R: [36, -80] },
    cross: { L: [-14, -104], R: [14, 104] },
  };
  const limb = (x1, y1, x2, y2, w, fill, ink = 10) => `<path d="M${x1} ${y1} L${x2} ${y2}" ${S(w + ink)}/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
  function arm(sx, sy, a, b, watch) {
    const up = 92, lo = 88, r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180, f = n => +n.toFixed(1);
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up, hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    const cx = ex + Math.sin(r2) * 12, cy = ey + Math.cos(r2) * 12, wx = ex + Math.sin(r2) * 70, wy = ey + Math.cos(r2) * 70;
    return `${limb(f(ex), f(ey), f(hx), f(hy), 26, SKIN)}${limb(sx, sy, f(ex), f(ey), 40, SHIRT)}
      <path d="M${f(ex - Math.sin(r2) * 2)} ${f(ey - Math.cos(r2) * 2)} L${f(cx)} ${f(cy)}" ${S(50)}/><path d="M${f(ex - Math.sin(r2) * 2)} ${f(ey - Math.cos(r2) * 2)} L${f(cx)} ${f(cy)}" stroke="${SHIRT}" stroke-width="40" stroke-linecap="round"/>
      ${watch ? `<path d="M${f(wx - Math.sin(r2) * 4)} ${f(wy - Math.cos(r2) * 4)} L${f(wx + Math.sin(r2) * 4)} ${f(wy + Math.cos(r2) * 4)}" stroke="${YEL}" stroke-width="30" stroke-linecap="butt"/><circle cx="${f(wx)}" cy="${f(wy)}" r="10" fill="${YEL}" ${S(4)}/>` : ''}
      <ellipse cx="${f(hx)}" cy="${f(hy)}" rx="19" ry="17" fill="${SKIN}" ${S(6)} transform="rotate(${-(a + b)} ${f(hx)} ${f(hy)})"/>`;
  }
  const MOUTH = {
    closed: `<path d="M146 196 Q160 208 174 195" fill="none" ${S(5)}/>`,
    mid: `<path d="M144 192 Q160 218 176 191 Q160 198 144 192 Z" fill="#7a2a2e" ${S(5)}/><path d="M152 207 Q160 202 168 206 Q161 213 152 207 Z" fill="#e8727a"/>`,
    wide: `<path d="M140 188 Q160 232 180 187 Q160 196 140 188 Z" fill="#7a2a2e" ${S(5)}/><path d="M146 191 Q160 197 174 190 L172 196 Q160 201 148 197 Z" fill="#fff"/><path d="M150 215 Q160 207 170 214 Q160 224 150 215 Z" fill="#e8727a"/>`,
    o: `<ellipse cx="160" cy="203" rx="10" ry="13" fill="#7a2a2e" ${S(5)}/>`,
    sad: `<path d="M147 206 Q160 194 173 206" fill="none" ${S(5)}/>`,
    sadOpen: `<path d="M145 208 Q160 188 175 208 Q160 214 145 208 Z" fill="#7a2a2e" ${S(5)}/>`,
    grin: `<path d="M140 188 Q160 226 180 187 Z" fill="#fff" ${S(5)}/>`,
  };
  G.draw = function (st = {}) {
    const p = st.pose || G.POSES.idle, mood = st.mood || 'happy', talk = st.mouth || 'closed';
    const sad = mood === 'sad', mk = sad ? (talk === 'closed' ? 'sad' : 'sadOpen') : (mood === 'grin' && talk === 'closed' ? 'grin' : talk);
    const eyes = st.blink ? `<path d="M126 158 Q136 164 146 158 M176 158 Q186 164 196 158" fill="none" ${S(5)}/>`
      : mood === 'grin' ? `<path d="M124 162 Q136 148 148 162 M174 162 Q186 148 198 162" fill="none" ${S(6)}/>`
      : `<ellipse cx="136" cy="158" rx="8" ry="11" fill="${INK}"/><ellipse cx="186" cy="158" rx="8" ry="11" fill="${INK}"/><circle cx="139" cy="153" r="3" fill="#fff"/><circle cx="189" cy="153" r="3" fill="#fff"/>`;
    const brows = sad ? `<path d="M122 136 Q134 134 148 126 M174 126 Q188 134 200 136" fill="none" ${S(6)}/>` : `<path d="M122 134 Q134 124 148 130 M174 130 Q188 124 200 134" fill="none" ${S(6)}/>`;
    const j = st.jump;
    const legs = j ? `${limb(140, 470, 112, 590, 44, JEAN, 11)}${limb(112, 590, 130, 690, 40, JEAN, 11)}${limb(182, 470, 214, 586, 44, JEAN, 11)}${limb(214, 586, 196, 682, 40, JEAN, 11)}
        <path d="M140 470 L112 590 L130 690 M182 470 L214 586 L196 682" fill="none" stroke="url(#gJ)" stroke-width="40"/>
        <path d="M134 694 Q90 700 92 684 Q100 668 136 674 Z M200 686 Q244 692 242 676 Q234 660 198 666 Z" fill="#fff" ${S(6)}/>`
      : `${limb(142, 470, 135, 722, 46, JEAN, 11)}${limb(180, 470, 187, 722, 46, JEAN, 11)}<path d="M142 470 L135 722 M180 470 L187 722" fill="none" stroke="url(#gJ)" stroke-width="44"/>
        <path d="M118 470 L204 470 L204 500 L118 500 Z" fill="${JEAN}"/><path d="M162 474 L162 560" ${S(4)}/>
        <path d="M136 760 Q86 766 84 748 Q88 726 136 730 Z M186 760 Q236 766 238 748 Q234 726 186 730 Z" fill="#fff" ${S(6)}/><path d="M86 752 L136 752 M236 752 L186 752" ${S(4)}/><path d="M108 736 l10 -4 M114 742 l10 -4 M214 736 l-10 -4 M208 742 l-10 -4" ${S(3)}/>`;
    return `<g filter="url(#boil)">
      <ellipse cx="160" cy="764" rx="120" ry="13" fill="#000" opacity="${j ? .05 : .1}"/>
      ${legs}
      <path d="M112 258 Q116 232 140 226 L180 226 Q204 232 208 258 L212 476 Q160 486 110 476 Z" fill="${SHIRT}" ${S(7)}/>
      <path d="M196 248 Q210 262 208 474 L196 476 Q200 360 188 240 Z" fill="#d9dee8" opacity=".6"/>
      <path d="M160 246 L160 476" ${S(3)}/>${[290, 345, 400, 450].map(y => `<circle cx="168" cy="${y}" r="4" fill="${INK}"/>`).join('')}
      <path d="M176 292 L204 292 L204 330 Q190 336 176 330 Z" fill="none" ${S(4)}/><rect x="182" y="276" width="16" height="26" rx="3" fill="${YEL}" ${S(4)}/>
      <path d="M146 222 L146 236 Q160 244 174 236 L174 222" fill="${SKIN}" ${S(6)}/>
      <path d="M144 226 L160 254 L146 264 L128 240 Z M176 226 L160 254 L174 264 L192 240 Z" fill="${SHIRT}" ${S(5)}/>
      <path d="M100 150 Q82 150 86 172 Q90 190 106 186 M220 150 Q238 150 234 172 Q230 190 214 186" fill="${SKIN}" ${S(6)}/>
      <path d="M100 136 Q98 70 160 66 Q222 70 220 136 Q222 196 198 218 Q182 230 160 230 Q138 230 122 218 Q98 196 100 136 Z" fill="${SKIN}" ${S(7)}/>
      <path d="M94 150 Q78 96 102 70 Q118 34 166 36 Q214 34 224 74 Q238 106 222 150 Q218 120 204 106 Q190 92 172 94 Q150 96 132 90 Q116 104 112 126 Q102 134 94 150 Z" fill="${HAIR}" ${S(6)}/>
      <path d="M94 150 Q78 96 102 70 Q118 34 166 36 Q214 34 224 74 Q238 106 222 150 Q218 120 204 106 Q190 92 172 94 Q150 96 132 90 Q116 104 112 126 Q102 134 94 150 Z" fill="url(#gH)"/>
      <path d="M110 66 Q118 30 156 32 Q170 14 198 26 Q226 34 226 66 Q214 50 196 52 Q176 40 156 50 Q132 44 110 66 Z" fill="${HAIR}" ${S(6)}/><path d="M110 66 Q118 30 156 32 Q170 14 198 26 Q226 34 226 66 Q214 50 196 52 Q176 40 156 50 Q132 44 110 66 Z" fill="url(#gH)"/><path d="M132 90 Q150 66 182 70 M150 46 Q170 36 196 40" fill="none" ${S(4)}/>
      ${eyes}${brows}
      <ellipse cx="124" cy="186" rx="10" ry="6" fill="#f2a08c" opacity=".35"/><ellipse cx="196" cy="186" rx="10" ry="6" fill="#f2a08c" opacity=".35"/>
      ${MOUTH[mk]}
      ${arm(118, 262, p.L[0], p.L[1], 0)}${arm(202, 262, p.R[0], p.R[1], 1)}
      ${sad && st.sweat ? `<path d="M232 118 Q244 138 232 150 Q220 138 232 118 Z" fill="#8fd0ff" ${S(4)}/>` : ''}
    </g>`;
  };
  G.lerpPose = (a, b, k) => ({ L: [a.L[0] + (b.L[0] - a.L[0]) * k, a.L[1] + (b.L[1] - a.L[1]) * k], R: [a.R[0] + (b.R[0] - a.R[0]) * k, a.R[1] + (b.R[1] - a.R[1]) * k] });
})();
