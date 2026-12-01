// ovyra doodle character — hand-drawn style SVG, original design.
// character({pose, mouth, eyes, extra}) -> SVG markup string (viewBox 0 0 300 560)
(function () {
  const INK = '#1e2235';
  const SKIN = '#fde4cf';
  const HOOD = '#5b8cff';
  const HOOD_D = '#3f6be0';
  const PANTS = '#2b3550';

  const defs = `
  <defs>
    <filter id="sketch" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="#2c4fb8" stroke-width="2.2" opacity=".55"/>
    </pattern>
    <pattern id="hatch2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#000" stroke-width="1.6" opacity=".35"/>
    </pattern>
    <linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b8cff"/><stop offset="1" stop-color="#38c8f0"/></linearGradient>
  </defs>`;

  // arm presets: [shoulderAngle, elbowAngle] for left/right (degrees, 0 = straight down)
  const POSES = {
    idle:     { L: [-14, 8],    R: [14, -8] },
    wave:     { L: [-14, 8],    R: [140, 30] },
    point:    { L: [-14, 8],    R: [92, -4] },
    cheer:    { L: [-150, -18], R: [150, 18] },
    shrug:    { L: [-62, -95],  R: [62, 95] },
    tired:    { L: [-6, 0],     R: [6, 0] },
    present:  { L: [-14, 8],    R: [62, 38] },
    think:    { L: [-14, 8],    R: [30, 140] },
  };
  const MOUTHS = {
    smile: '<path d="M134 128 Q150 146 168 128" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>',
    grin:  '<path d="M130 126 Q150 156 172 126 Z" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M138 140 Q150 147 163 140" fill="none" stroke="#f08a8a" stroke-width="5" stroke-linecap="round"/>',
    open:  '<ellipse cx="151" cy="134" rx="10" ry="12" fill="#7a2e2e" stroke="' + INK + '" stroke-width="4"/>',
    flat:  '<path d="M137 134 L165 133" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>',
    sad:   '<path d="M135 140 Q151 126 167 140" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>',
  };
  const EYES = {
    normal: '<circle cx="132" cy="100" r="5" fill="' + INK + '"/><circle cx="170" cy="100" r="5" fill="' + INK + '"/>',
    happy:  '<path d="M124 102 Q132 92 140 102" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M162 102 Q170 92 178 102" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>',
    wide:   '<circle cx="132" cy="100" r="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="133" cy="101" r="3.5" fill="' + INK + '"/><circle cx="170" cy="100" r="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="171" cy="101" r="3.5" fill="' + INK + '"/>',
    tired:  '<path d="M124 102 L140 102" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M162 102 L178 102" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M126 110 Q132 114 138 110 M164 110 Q170 114 176 110" fill="none" stroke="#9aa3b5" stroke-width="2"/>',
  };

  function arm(side, a, b, holding) {
    // shoulder points
    const sx = side === 'L' ? 112 : 190, sy = 205;
    const up = 62, lo = 58;
    const r1 = (a * Math.PI) / 180, r2 = ((a + b) * Math.PI) / 180;
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up;
    const hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    return `
      <path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" stroke="${HOOD}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity=".9" transform="translate(${side === 'L' ? -9 : 9} 0)" opacity=".5"/>
      <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="14" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
      ${holding ? holding(hx, hy) : ''}`;
  }

  window.character = function ({ pose = 'idle', mouth = 'smile', eyes = 'normal', sweat = false, sparkle = false } = {}) {
    const p = POSES[pose] || POSES.idle;
    return `<svg viewBox="0 0 300 560" overflow="visible" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">${defs}
    <g filter="url(#sketch)" stroke-linejoin="round">
      <!-- shadow -->
      <ellipse cx="150" cy="540" rx="80" ry="10" fill="#000" opacity=".12"/>
      <!-- legs -->
      <path d="M128 380 L120 515" stroke="${PANTS}" stroke-width="26" stroke-linecap="round"/>
      <path d="M174 380 L182 515" stroke="${PANTS}" stroke-width="26" stroke-linecap="round"/>
      <path d="M128 380 L120 515 M174 380 L182 515" stroke="${INK}" stroke-width="3" fill="none" opacity=".5" transform="translate(-12 0)"/>
      <!-- shoes -->
      <path d="M94 528 Q100 510 126 512 L134 530 Q110 536 94 528 Z" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <path d="M208 528 Q202 510 176 512 L168 530 Q192 536 208 528 Z" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <!-- hoodie body -->
      <path d="M104 210 Q100 196 120 188 L182 188 Q202 196 198 210 L208 392 Q151 404 94 392 Z" fill="${HOOD}" stroke="${INK}" stroke-width="4.5"/>
      <path d="M104 210 Q100 196 120 188 L182 188 Q202 196 198 210 L208 392 Q151 404 94 392 Z" fill="url(#hatch)"/>
      <!-- pocket -->
      <path d="M122 318 L180 318 L188 362 L114 362 Z" fill="${HOOD_D}" stroke="${INK}" stroke-width="3.5"/>
      <!-- hood strings -->
      <path d="M138 192 L134 236 M164 192 L168 236" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="134" cy="238" r="3.5" fill="#fff"/><circle cx="168" cy="238" r="3.5" fill="#fff"/>
      <!-- ovyra 'o' logo -->
      <circle cx="151" cy="272" r="17" fill="none" stroke="url(#og)" stroke-width="9"/>
      <!-- arms in front -->
      ${arm('L', p.L[0], p.L[1])}
      ${arm('R', p.R[0], p.R[1])}
      <!-- neck -->
      <path d="M140 160 L140 190 L162 190 L162 160" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
      <!-- head -->
      <path d="M100 104 Q98 52 150 46 Q204 50 202 104 Q204 166 151 170 Q98 166 100 104 Z" fill="${SKIN}" stroke="${INK}" stroke-width="4.5"/>
      <path d="M100 118 Q104 160 150 168" fill="none" stroke="url(#hatch2)" stroke-width="14" opacity=".5"/>
      <!-- ears -->
      <path d="M100 98 Q86 100 90 116 Q94 126 102 122" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
      <path d="M202 98 Q216 100 212 116 Q208 126 200 122" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
      <!-- hair: curly top -->
      <path d="M98 92 Q92 58 116 44 Q122 28 142 32 Q156 20 172 30 Q194 28 198 50 Q214 64 204 92 Q196 74 180 70 Q170 80 156 72 Q142 82 128 72 Q112 78 98 92 Z" fill="#2a2320" stroke="${INK}" stroke-width="4"/>
      <path d="M118 52 q8 -6 14 2 M146 42 q8 -6 14 2 M172 50 q8 -6 14 2" fill="none" stroke="#6b5a4e" stroke-width="3" stroke-linecap="round"/>
      <!-- glasses -->
      <rect x="116" y="86" width="34" height="28" rx="11" fill="rgba(255,255,255,.25)" stroke="${INK}" stroke-width="4"/>
      <rect x="154" y="86" width="34" height="28" rx="11" fill="rgba(255,255,255,.25)" stroke="${INK}" stroke-width="4"/>
      <path d="M150 98 L154 98" stroke="${INK}" stroke-width="4"/>
      <!-- eyes / brows / mouth -->
      ${(EYES[eyes] || EYES.normal).replace(/cx="132"/g, 'cx="133"').replace(/cx="170"/g, 'cx="171"')}
      <path d="M120 78 Q133 72 146 78 M158 78 Q171 72 184 78" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="116" cy="128" r="8" fill="#f7a8a0" opacity=".55"/><circle cx="188" cy="128" r="8" fill="#f7a8a0" opacity=".55"/>
      ${MOUTHS[mouth] || MOUTHS.smile}
      ${sweat ? `<path d="M210 70 Q218 84 210 92 Q202 84 210 70 Z" fill="#9fd8ff" stroke="${INK}" stroke-width="3"/>` : ''}
      ${sparkle ? `<path d="M232 40 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z" fill="#38c8f0" stroke="${INK}" stroke-width="2.5"/><path d="M60 70 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 Z" fill="#6b8cff" stroke="${INK}" stroke-width="2"/>` : ''}
    </g></svg>`;
  };
})();
