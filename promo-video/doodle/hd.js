// Hand-drawn hatched prop kit (pastel hatch + black ink), reference style.
(function () {
  const K = '#1b1f2e';
  const S = (w = 5) => `stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const PAL = { teal: ['#d8f3ef', '#3fb6a8'], blue: ['#dde7fb', '#5a7fd6'], purple: ['#ebe1fb', '#8a63d2'], green: ['#dff3e1', '#3e9a52'],
    orange: ['#fde3d6', '#e0673f'], yellow: ['#fff1c7', '#e0a800'], red: ['#fde0e0', '#d94848'], grey: ['#eef0f4', '#8a93a6'], brown: ['#f3e2cf', '#a8703f'] };
  const H = window.HD = {};
  H.defs = `<svg width="0" height="0" style="position:absolute"><defs>${Object.entries(PAL).map(([k, [, c]]) =>
    `<pattern id="hd_${k}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="${c}" stroke-width="2.6"/></pattern>`).join('')}</defs></svg>`;
  const F = c => `fill="${PAL[c][0]}"`, Hh = c => `fill="url(#hd_${c})"`;
  // shape filled with tint + hatch + ink outline
  const sh = (tag, attrs, c, w = 5) => `<${tag} ${attrs} ${F(c)}/><${tag} ${attrs} ${Hh(c)}/><${tag} ${attrs} fill="none" ${S(w)}/>`;
  H.PAL = PAL; H.sh = sh; H.S = S;
  const I = {
    paper: sh('path', 'd="M24 8 L66 8 L80 22 L80 92 L24 92 Z"', 'grey') + `<path d="M66 8 L66 22 L80 22" fill="none" ${S(4)}/><path d="M34 40 H70 M34 54 H70 M34 68 H58" ${S(4)}/>`,
    clock: sh('circle', 'cx="50" cy="52" r="38"', 'orange') + `<path d="M50 30 V54 L66 64" fill="none" ${S(6)}/><path d="M30 10 L40 18 M70 10 L60 18" ${S(5)}/>`,
    hourglass: sh('path', 'd="M26 10 H74 Q74 40 54 50 Q74 60 74 90 H26 Q26 60 46 50 Q26 40 26 10 Z"', 'yellow') + `<path d="M20 10 H80 M20 90 H80" ${S(7)}/>`,
    calc: sh('rect', 'x="22" y="8" width="56" height="84" rx="8"', 'teal') + `<rect x="31" y="17" width="38" height="18" rx="3" fill="#fff" ${S(4)}/>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${31 + c * 14}" y="${43 + r * 15}" width="10" height="10" rx="2" fill="#fff" ${S(3)}/>`).join('')).join('')}`,
    qr: sh('rect', 'x="10" y="10" width="80" height="80" rx="8"', 'grey') + `<rect x="20" y="20" width="22" height="22" fill="none" ${S(5)}/><rect x="58" y="20" width="22" height="22" fill="none" ${S(5)}/><rect x="20" y="58" width="22" height="22" fill="none" ${S(5)}/><rect x="27" y="27" width="8" height="8" fill="${K}"/><rect x="65" y="27" width="8" height="8" fill="${K}"/><rect x="27" y="65" width="8" height="8" fill="${K}"/><path d="M60 60 h8 M76 60 v10 M60 76 v6 M68 82 h12" ${S(5)}/>`,
    menu: sh('path', 'd="M20 10 H80 V90 H20 Z"', 'yellow') + `<path d="M32 28 H68 M32 44 H68 M32 60 H68 M32 76 H54" ${S(4)}/>`,
    phone: sh('rect', 'x="28" y="6" width="44" height="88" rx="10"', 'blue') + `<rect x="35" y="18" width="30" height="58" rx="3" fill="#fff" ${S(3)}/><path d="M45 84 H55" ${S(4)}/>`,
    chef: sh('path', 'd="M28 58 Q8 40 26 26 Q32 6 50 12 Q68 6 74 26 Q92 40 72 58 Z"', 'grey') + sh('rect', 'x="30" y="58" width="40" height="26" rx="4"', 'grey'),
    bell: sh('path', 'd="M16 76 Q20 34 50 30 Q80 34 84 76 Z"', 'yellow') + `<path d="M8 80 H92 M50 30 V22" ${S(6)}/><circle cx="50" cy="18" r="5" fill="${K}"/>`,
    table: sh('path', 'd="M8 40 L92 40 L84 26 L16 26 Z"', 'brown') + `<path d="M22 40 V88 M78 40 V88 M14 88 H30 M70 88 H86" ${S(6)}/>`,
    receipt: sh('path', 'd="M24 8 H76 V92 L67 85 L58 92 L50 85 L42 92 L33 85 L24 92 Z"', 'grey') + `<path d="M34 28 H66 M34 44 H66 M34 60 H52" ${S(4)}/>`,
    users: sh('circle', 'cx="36" cy="34" r="13"', 'purple') + sh('circle', 'cx="66" cy="34" r="13"', 'teal') + sh('path', 'd="M12 84 Q36 50 60 84 Z"', 'purple') + sh('path', 'd="M44 84 Q66 54 90 84 Z"', 'teal'),
    chart: sh('rect', 'x="16" y="56" width="16" height="32"', 'teal') + sh('rect', 'x="42" y="40" width="16" height="48"', 'blue') + sh('rect', 'x="68" y="22" width="16" height="66"', 'green') + `<path d="M8 90 H94" ${S(5)}/>`,
    gear: sh('path', 'd="M50 14 L58 24 L72 20 L74 34 L88 40 L80 52 L88 64 L74 70 L72 84 L58 80 L50 90 L42 80 L28 84 L26 70 L12 64 L20 52 L12 40 L26 34 L28 20 L42 24 Z"', 'grey') + `<circle cx="50" cy="52" r="12" fill="#fff" ${S(5)}/>`,
    tablet: sh('rect', 'x="8" y="18" width="84" height="64" rx="8"', 'blue') + `<rect x="18" y="27" width="64" height="46" rx="3" fill="#fff" ${S(3)}/><rect x="24" y="33" width="22" height="14" fill="${PAL.yellow[1]}"/><rect x="54" y="33" width="22" height="14" fill="${PAL.orange[1]}"/><path d="M24 58 H76 M24 66 H56" ${S(3)}/>`,
    laptop: sh('rect', 'x="18" y="16" width="64" height="46" rx="5"', 'blue') + sh('path', 'd="M6 76 H94 L86 64 H14 Z"', 'grey'),
    pos: sh('rect', 'x="14" y="14" width="72" height="54" rx="8"', 'blue') + `<path d="M30 88 H70 M50 68 V88" ${S(6)}/>` + sh('path', 'd="M32 50 Q50 24 68 50 Z"', 'yellow'),
    x: `<path d="M24 24 L76 76 M76 24 L24 76" stroke="#d94848" stroke-width="12" stroke-linecap="round"/>`,
    check: sh('circle', 'cx="50" cy="50" r="40"', 'green') + `<path d="M30 52 l14 14 l26 -30" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    noapp: sh('rect', 'x="28" y="10" width="44" height="80" rx="10"', 'blue') + `<path d="M50 34 V60 M40 50 L50 60 L60 50" fill="none" ${S(5)}/><path d="M12 12 L88 88" stroke="#d94848" stroke-width="11" stroke-linecap="round"/>`,
    restaurant: sh('path', 'd="M14 40 H86 L80 20 H20 Z"', 'orange') + sh('rect', 'x="20" y="40" width="60" height="46"', 'yellow') + `<rect x="42" y="58" width="16" height="28" fill="#fff" ${S(5)}/>`,
    star: `<path d="M50 8 L60 38 L92 40 L66 60 L76 92 L50 72 L24 92 L34 60 L8 40 L40 38 Z" fill="#ffc83d" ${S(5)}/>`,
  };
  H.icon = (n, cls = '') => `<svg viewBox="0 0 100 100" overflow="visible" style="width:100%;height:100%"><g filter="url(#boil)">${I[n] || I.star}</g></svg>`;
  H.table = n => `<svg viewBox="0 0 160 130" overflow="visible" style="width:100%;height:100%"><g filter="url(#boil)">${sh('path', 'd="M10 56 L150 56 L136 34 L24 34 Z"', 'brown')}<path d="M30 56 V118 M130 56 V118 M20 118 H40 M120 118 H140" ${S(6)}/>
    ${sh('rect', 'x="56" y="0" width="48" height="30" rx="6"', n === 'T2' ? 'yellow' : 'grey')}<text x="80" y="24" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="24" fill="${K}">${n}</text></g></svg>`;
  // growth chart with rocket (ids: gc_b0..3, gc_arrow, gc_head, gc_rocket)
  H.growth = () => `<svg viewBox="0 0 520 620" overflow="visible" style="width:100%;height:100%"><g filter="url(#boil)">
    <path d="M60 40 V560 H500" fill="none" ${S(6)}/>
    ${['teal', 'blue', 'purple', 'green'].map((c, i) => { const x = 90 + i * 100, h = [110, 210, 310, 420][i]; return `<g id="gc_b${i}" data-h="${h}" style="transform-box:fill-box;transform-origin:50% 100%">${sh('rect', `x="${x}" y="${556 - h}" width="76" height="${h}"`, c, 6)}</g>`; }).join('')}
    <path id="gc_arrow" d="M100 380 Q250 260 450 130" fill="none" stroke="#e5603f" stroke-width="10" stroke-linecap="round"/>
    <path id="gc_head" d="M418 128 L456 126 L442 160" fill="none" stroke="#e5603f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <g id="gc_rocket" transform="translate(470 60) rotate(45)">
      <path d="M-14 30 Q0 64 14 30 Z" fill="#ffd36a" ${S(4)}/>
      <path d="M-18 10 L-34 34 L-16 28 Z M18 10 L34 34 L16 28 Z" fill="#e9876e" ${S(4)}/>
      <path d="M0 -44 Q24 -18 18 30 L-18 30 Q-24 -18 0 -44 Z" fill="#fff" ${S(5)}/>
      <circle cx="0" cy="-6" r="10" fill="#c9d6e8" ${S(4)}/>
    </g></g></svg>`;
})();
