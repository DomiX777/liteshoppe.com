// ovyra doodle character v3 — stick-figure, hand-drawn sketch style (original design).
// character({pose, mouth, eyes, brows, sweat, sparkle}) -> SVG string (viewBox 0 0 300 640)
(function () {
  const INK = '#1b1f2e';
  const TEE = '#cfdcff';
  const HAIR = '#1f2433';
  const defs = `
  <defs>
    <filter id="sketch" x="-20%" y="-10%" width="140%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="5" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <pattern id="teeHatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-48)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="#3d5fc4" stroke-width="3" opacity=".75"/>
    </pattern>
    <pattern id="hairHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#5b6478" stroke-width="2"/>
    </pattern>
    <linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b8cff"/><stop offset="1" stop-color="#38c8f0"/></linearGradient>
  </defs>`;
  // [shoulder, elbow] degrees; 0 = down; positive = viewer's right
  const POSES = {
    idle:    { L: [-12, 6],    R: [12, -6] },
    wave:    { L: [-12, 6],    R: [140, 30] },
    point:   { L: [-12, 6],    R: [118, -10] },
    cheer:   { L: [-150, -18], R: [150, 18] },
    shrug:   { L: [-60, -95],  R: [60, 95] },
    tired:   { L: [-4, 0],     R: [4, 0] },
    present: { L: [-12, 6],    R: [62, 40] },
    think:   { L: [-12, 6],    R: [26, 145] },
    hips:    { L: [-45, 100],  R: [12, -6] },
  };
  const MOUTHS = {
    smile: `<path d="M134 142 Q150 156 166 142" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
    grin:  `<path d="M131 138 Q150 166 169 138 Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`,
    open:  `<ellipse cx="150" cy="146" rx="9" ry="11" fill="${INK}"/>`,
    flat:  `<path d="M137 146 L163 145" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
    sad:   `<path d="M135 152 Q150 138 165 152" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
  };
  const EYES = {
    normal: `<ellipse cx="131" cy="114" rx="6" ry="8" fill="${INK}"/><ellipse cx="169" cy="114" rx="6" ry="8" fill="${INK}"/>`,
    happy:  `<path d="M123 117 Q131 106 139 117" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M161 117 Q169 106 177 117" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
    wide:   `<circle cx="131" cy="114" r="10" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="132" cy="115" r="4.5" fill="${INK}"/><circle cx="169" cy="114" r="10" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="170" cy="115" r="4.5" fill="${INK}"/>`,
    tired:  `<path d="M123 116 L139 116" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M161 116 L177 116" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
  };
  const BROWS = {
    normal:  `<path d="M121 96 Q131 91 141 95 M159 95 Q169 91 179 96" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    worried: `<path d="M121 92 Q131 94 141 100 M159 100 Q169 94 179 92" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  };
  function arm(side, a, b) {
    const sx = side === 'L' ? 104 : 196, sy = 204, up = 84, lo = 80;
    const r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180;
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up;
    const hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    const s2x = sx + Math.sin(r1) * 42, s2y = sy + Math.cos(r1) * 42; // sleeve end
    return `
      <path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${sx} ${sy} L${s2x.toFixed(1)} ${s2y.toFixed(1)}" stroke="${INK}" stroke-width="40" stroke-linecap="butt"/>
      <path d="M${sx} ${sy} L${s2x.toFixed(1)} ${s2y.toFixed(1)}" stroke="${TEE}" stroke-width="31" stroke-linecap="butt"/>
      <path d="M${sx} ${sy} L${s2x.toFixed(1)} ${s2y.toFixed(1)}" stroke="url(#teeHatch)" stroke-width="31" stroke-linecap="butt"/>
      <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  }
  window.character = function ({ pose = 'idle', mouth = 'smile', eyes = 'normal', brows, sweat = false, sparkle = false } = {}) {
    const p = POSES[pose] || POSES.idle;
    const br = brows || (mouth === 'sad' || eyes === 'wide' || eyes === 'tired' ? 'worried' : 'normal');
    return `<svg viewBox="0 0 300 640" overflow="visible" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">${defs}
    <g filter="url(#sketch)" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="150" cy="622" rx="78" ry="9" fill="#000" opacity=".10"/>
      <!-- legs -->
      <path d="M132 392 L124 604 M168 392 L176 604" stroke="${INK}" stroke-width="5" fill="none"/>
      <path d="M124 604 L100 606 M176 604 L200 606" stroke="${INK}" stroke-width="5"/>
      <!-- arms (behind t-shirt body for sleeves layering) -->
      ${arm('L', p.L[0], p.L[1])}
      ${arm('R', p.R[0], p.R[1])}
      <!-- t-shirt -->
      <path d="M106 196 Q112 184 132 182 Q150 194 168 182 Q188 184 194 196 L192 396 L108 396 Z" fill="${TEE}" stroke="${INK}" stroke-width="5"/>
      <path d="M106 196 Q112 184 132 182 Q150 194 168 182 Q188 184 194 196 L192 396 L108 396 Z" fill="url(#teeHatch)"/>
      <path d="M132 182 Q150 200 168 182" fill="none" stroke="${INK}" stroke-width="4"/>
      <!-- ovyra logo on chest -->
      <circle cx="171" cy="232" r="13" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <circle cx="171" cy="232" r="7.5" fill="none" stroke="url(#og)" stroke-width="5"/>
      <!-- neck -->
      <path d="M150 166 L150 186" stroke="${INK}" stroke-width="5"/>
      <!-- head -->
      <circle cx="150" cy="118" r="54" fill="#fff" stroke="${INK}" stroke-width="5"/>
      <!-- hair: wavy swoop to the side (not spiky) -->
      <path d="M96 116 Q88 66 128 54 Q150 42 176 50 Q212 60 206 104 Q196 84 178 80 Q186 92 176 98 Q168 80 146 78 Q150 90 140 96 Q132 80 114 88 Q104 96 96 116 Z" fill="${HAIR}" stroke="${INK}" stroke-width="4.5"/>
      <path d="M96 116 Q88 66 128 54 Q150 42 176 50 Q212 60 206 104 Q196 84 178 80 Q186 92 176 98 Q168 80 146 78 Q150 90 140 96 Q132 80 114 88 Q104 96 96 116 Z" fill="url(#hairHatch)" opacity=".5"/>
      ${EYES[eyes] || EYES.normal}
      ${BROWS[br]}
      ${MOUTHS[mouth] || MOUTHS.smile}
      ${sweat ? `<path d="M212 76 Q221 92 212 101 Q203 92 212 76 Z" fill="#9fd8ff" stroke="${INK}" stroke-width="3"/>` : ''}
      ${sparkle ? `<path d="M238 40 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z" fill="#38c8f0" stroke="${INK}" stroke-width="2.5"/><path d="M56 70 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 Z" fill="#6b8cff" stroke="${INK}" stroke-width="2"/>` : ''}
    </g></svg>`;
  };
})();
