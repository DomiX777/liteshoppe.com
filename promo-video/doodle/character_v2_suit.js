// ovyra doodle character v2 — adult professional, hand-drawn sketch style (original design).
// character({pose, mouth, eyes, brows, sweat, sparkle}) -> SVG string (viewBox 0 0 300 640)
(function () {
  const INK = '#1e2235';
  const SKIN = '#f2c9a5';
  const JACKET = '#2c3a5e';
  const PANTS = '#4a5568';
  const HAIR = '#231d1a';

  const defs = `
  <defs>
    <filter id="sketch" x="-15%" y="-10%" width="130%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <pattern id="hatchJ" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#0f1630" stroke-width="2" opacity=".45"/>
    </pattern>
    <pattern id="hatchP" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#1f2937" stroke-width="1.8" opacity=".4"/>
    </pattern>
    <pattern id="hatchS" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#8a5a3c" stroke-width="1.4" opacity=".35"/>
    </pattern>
    <linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b8cff"/><stop offset="1" stop-color="#38c8f0"/></linearGradient>
  </defs>`;

  // [shoulder, elbow] degrees; 0 = straight down; positive = towards viewer's right
  const POSES = {
    idle:    { L: [-10, 6],    R: [10, -6] },
    wave:    { L: [-10, 6],    R: [145, 28] },
    point:   { L: [-10, 6],    R: [88, -2] },
    cheer:   { L: [-152, -16], R: [152, 16] },
    shrug:   { L: [-58, -92],  R: [58, 92] },
    tired:   { L: [-4, 0],     R: [4, 0] },
    present: { L: [-10, 6],    R: [58, 40] },
    think:   { L: [-10, 6],    R: [28, 142] },
    hips:    { L: [-42, 95],   R: [42, -95] },
  };
  const MOUTHS = {
    smile: `<path d="M136 121 Q150 132 164 121" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`,
    grin:  `<path d="M133 118 Q150 140 167 118 Z" fill="#fff" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>`,
    open:  `<ellipse cx="150" cy="124" rx="8" ry="9" fill="#6b2a2a" stroke="${INK}" stroke-width="3.4"/>`,
    flat:  `<path d="M138 123 L162 122" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`,
    sad:   `<path d="M137 127 Q150 116 163 127" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`,
  };
  const EYES = {
    normal: `<ellipse cx="133" cy="92" rx="4" ry="5" fill="${INK}"/><ellipse cx="167" cy="92" rx="4" ry="5" fill="${INK}"/>`,
    happy:  `<path d="M126 94 Q133 86 140 94" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/><path d="M160 94 Q167 86 174 94" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`,
    wide:   `<circle cx="133" cy="92" r="6.5" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="134" cy="93" r="3" fill="${INK}"/><circle cx="167" cy="92" r="6.5" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="168" cy="93" r="3" fill="${INK}"/>`,
    tired:  `<path d="M126 93 L140 93" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/><path d="M160 93 L174 93" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/><path d="M127 100 Q133 104 139 100 M161 100 Q167 104 173 100" fill="none" stroke="#8b7f74" stroke-width="2"/>`,
  };
  const BROWS = {
    normal:  `<path d="M124 80 Q133 75 142 79 M158 79 Q167 75 176 80" fill="none" stroke="${HAIR}" stroke-width="5" stroke-linecap="round"/>`,
    worried: `<path d="M124 76 Q133 79 142 84 M158 84 Q167 79 176 76" fill="none" stroke="${HAIR}" stroke-width="5" stroke-linecap="round"/>`,
  };

  function arm(side, a, b) {
    const sx = side === 'L' ? 104 : 196, sy = 196;
    const up = 86, lo = 80;
    const r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180;
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up;
    const hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    const d = `M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`;
    const cx = hx - Math.sin(r2) * 12, cy = hy - Math.cos(r2) * 12;
    return `
      <path d="${d}" fill="none" stroke="${INK}" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${JACKET}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="14" fill="${SKIN}" stroke="${INK}" stroke-width="3.8"/>`;
  }

  window.character = function ({ pose = 'idle', mouth = 'smile', eyes = 'normal', brows, sweat = false, sparkle = false } = {}) {
    const p = POSES[pose] || POSES.idle;
    const br = brows || (mouth === 'sad' || eyes === 'wide' || eyes === 'tired' ? 'worried' : 'normal');
    return `<svg viewBox="0 0 300 640" overflow="visible" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">${defs}
    <g filter="url(#sketch)" stroke-linejoin="round">
      <ellipse cx="150" cy="622" rx="88" ry="11" fill="#000" opacity=".12"/>
      <path d="M126 398 L118 590 L146 590 L150 420 L154 590 L182 590 L174 398 Z" fill="${PANTS}" stroke="${INK}" stroke-width="4"/>
      <path d="M126 398 L118 590 L146 590 L150 420 L154 590 L182 590 L174 398 Z" fill="url(#hatchP)"/>
      <path d="M92 608 Q96 588 122 586 L146 588 L146 610 Q118 614 92 608 Z" fill="#3a2a22" stroke="${INK}" stroke-width="4"/>
      <path d="M208 608 Q204 588 178 586 L154 588 L154 610 Q182 614 208 608 Z" fill="#3a2a22" stroke="${INK}" stroke-width="4"/>
      <path d="M118 176 L182 176 L186 400 L114 400 Z" fill="#f8fafc" stroke="${INK}" stroke-width="4"/>
      <path d="M100 196 Q100 180 124 174 L138 174 L150 262 L162 174 L176 174 Q200 180 200 196 L210 404 L160 404 L150 300 L140 404 L90 404 Z" fill="${JACKET}" stroke="${INK}" stroke-width="4.5"/>
      <path d="M100 196 Q100 180 124 174 L138 174 L150 262 L162 174 L176 174 Q200 180 200 196 L210 404 L160 404 L150 300 L140 404 L90 404 Z" fill="url(#hatchJ)"/>
      <path d="M126 174 L150 262 L132 226 L118 200 Z" fill="#3a4a74" stroke="${INK}" stroke-width="3.5"/>
      <path d="M174 174 L150 262 L168 226 L182 200 Z" fill="#3a4a74" stroke="${INK}" stroke-width="3.5"/>
      <path d="M134 170 L150 190 L142 196 L130 178 Z M166 170 L150 190 L158 196 L170 178 Z" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <circle cx="150" cy="318" r="4.5" fill="#0f1630"/><circle cx="150" cy="350" r="4.5" fill="#0f1630"/>
      <circle cx="180" cy="226" r="9" fill="none" stroke="url(#og)" stroke-width="5"/>
      <path d="M108 300 L134 300" stroke="#0f1630" stroke-width="3"/>
      ${arm('L', p.L[0], p.L[1])}
      ${arm('R', p.R[0], p.R[1])}
      <path d="M138 134 L138 172 Q150 180 162 172 L162 134" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
      <path d="M138 150 L162 150 L162 168 L138 168 Z" fill="url(#hatchS)"/>
      <path d="M110 86 Q97 86 99 102 Q102 114 112 110" fill="${SKIN}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M190 86 Q203 86 201 102 Q198 114 188 110" fill="${SKIN}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M110 84 Q108 40 150 36 Q192 40 190 84 Q192 136 150 142 Q108 136 110 84 Z" fill="${SKIN}" stroke="${INK}" stroke-width="4.5"/>
      <path d="M111 98 Q112 140 150 145 Q188 140 189 98 Q184 118 172 114 Q160 108 150 112 Q140 108 128 114 Q116 118 111 98 Z" fill="${HAIR}" opacity=".88" stroke="${INK}" stroke-width="3"/>
      <path d="M136 110 Q150 104 164 110" fill="none" stroke="${HAIR}" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="150" cy="122" rx="15" ry="8" fill="${SKIN}" opacity=".95"/>
      <path d="M108 80 Q102 38 146 30 Q190 26 196 66 Q198 78 191 84 Q188 60 168 54 Q150 50 138 56 L132 50 Q118 60 112 76 Z" fill="${HAIR}" stroke="${INK}" stroke-width="4"/>
      <path d="M138 56 Q160 40 184 52" fill="none" stroke="#5a4a40" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M150 88 Q146 102 150 106 Q154 107 156 104" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      ${EYES[eyes] || EYES.normal}
      ${BROWS[br]}
      ${MOUTHS[mouth] || MOUTHS.smile}
      ${sweat ? `<path d="M202 54 Q211 70 202 79 Q193 70 202 54 Z" fill="#9fd8ff" stroke="${INK}" stroke-width="3"/>` : ''}
      ${sparkle ? `<path d="M236 30 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z" fill="#38c8f0" stroke="${INK}" stroke-width="2.5"/><path d="M58 60 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 Z" fill="#6b8cff" stroke="${INK}" stroke-width="2"/>` : ''}
    </g></svg>`;
  };
})();
