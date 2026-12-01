// ovyra doodle art kit — hand-drawn sketch style SVG pieces (global defs in page).
(function () {
  const INK = '#1d2130';
  const S = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const A = window.ART = {};
  A.INK = INK;

  A.defs = `
  <svg width="0" height="0" style="position:absolute">
    <defs>
      <filter id="boil" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence id="boilT" type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="1" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      ${[['hBlue', '#4f74d8', -48, 9, 3], ['hNavy', '#1b2a55', -40, 8, 3.2], ['hYel', '#e59a12', 40, 8, 3], ['hGrey', '#7d8699', 35, 8, 2],
        ['hGreen', '#2f8a4b', -35, 8, 2.6], ['hHair', '#121624', 35, 6, 2.6], ['hGlass', '#7aa7e8', -40, 22, 2.2], ['hSky', '#38bdf8', -40, 8, 3],
        ['hRed', '#d94b4b', 40, 8, 2.6], ['hBrown', '#8a5a3c', 30, 7, 2.4]]
        .map(([id, c, r, s, w]) => `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(${r})"><line x1="0" y1="0" x2="0" y2="${s}" stroke="${c}" stroke-width="${w}" opacity=".85"/></pattern>`).join('')}
      <linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b8cff"/><stop offset="1" stop-color="#38c8f0"/></linearGradient>
    </defs>
  </svg>`;

  /* ---------------- CHARACTER ---------------- */
  const POSES = {
    idle:    { L: [-14, 8],    R: [14, -8] },
    wave:    { L: [-40, 100],  R: [140, 30] },
    present: { L: [-40, 100],  R: [100, 25] },
    point:   { L: [-14, 8],    R: [115, -8] },
    cheer:   { L: [-150, -18], R: [150, 18] },
    shrug:   { L: [-62, -95],  R: [62, 95] },
    tired:   { L: [-5, 0],     R: [5, 0] },
    think:   { L: [-40, 100],  R: [28, 145] },
    hold:    { L: [-28, 70],   R: [28, -70] },
  };
  const MOUTH = {
    smile: `<path d="M134 152 Q152 168 170 152" fill="none" ${S(5)}/>`,
    grin:  `<path d="M130 148 Q152 178 174 148 Z" fill="#fff" ${S(5)}/><path d="M142 162 Q152 168 162 162" fill="none" stroke="#e86a6a" stroke-width="5" stroke-linecap="round"/>`,
    open:  `<ellipse cx="152" cy="158" rx="10" ry="12" fill="${INK}"/>`,
    flat:  `<path d="M138 158 L166 157" fill="none" ${S(5)}/>`,
    sad:   `<path d="M136 164 Q152 150 168 164" fill="none" ${S(5)}/>`,
  };
  const EYES = {
    normal: `<ellipse cx="132" cy="124" rx="6.5" ry="9" fill="${INK}"/><ellipse cx="172" cy="124" rx="6.5" ry="9" fill="${INK}"/>`,
    happy:  `<path d="M124 128 Q132 116 140 128 M164 128 Q172 116 180 128" fill="none" ${S(5)}/>`,
    wide:   `<circle cx="132" cy="124" r="11" fill="#fff" ${S(4)}/><circle cx="133" cy="125" r="5" fill="${INK}"/><circle cx="172" cy="124" r="11" fill="#fff" ${S(4)}/><circle cx="173" cy="125" r="5" fill="${INK}"/>`,
    tired:  `<path d="M124 126 L140 126 M164 126 L180 126" fill="none" ${S(5)}/><path d="M125 134 Q132 138 139 134 M165 134 Q172 138 179 134" fill="none" stroke="#9aa1ae" stroke-width="2.5"/>`,
  };
  const BROWS = {
    normal:  `<path d="M122 104 Q132 98 142 103 M162 103 Q172 98 182 104" fill="none" ${S(4.5)}/>`,
    worried: `<path d="M122 99 Q132 102 142 108 M162 108 Q172 102 182 99" fill="none" ${S(4.5)}/>`,
  };
  function arm(side, a, b) {
    const sx = side === 'L' ? 110 : 194, sy = 222, up = 80, lo = 78;
    const r1 = a * Math.PI / 180, r2 = (a + b) * Math.PI / 180;
    const ex = sx + Math.sin(r1) * up, ey = sy + Math.cos(r1) * up;
    const hx = ex + Math.sin(r2) * lo, hy = ey + Math.cos(r2) * lo;
    const k = 0.72, cx = sx + Math.sin(r1) * up * k, cy = sy + Math.cos(r1) * up * k;
    const cx2 = sx + Math.sin(r1) * up * 0.95, cy2 = sy + Math.cos(r1) * up * 0.95;
    return `
      <path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" ${S(5.5)}/>
      <path d="M${sx} ${sy} L${cx.toFixed(1)} ${cy.toFixed(1)}" ${S(44)} stroke-linecap="round"/>
      <path d="M${sx} ${sy} L${cx.toFixed(1)} ${cy.toFixed(1)}" stroke="#fff" stroke-width="34" stroke-linecap="round"/>
      <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="12" fill="#fff" ${S(4.5)}/>`;
  }
  A.character = function ({ pose = 'idle', mouth = 'smile', eyes = 'normal', brows, apron = false, sweat = false, burst = false } = {}) {
    const p = POSES[pose] || POSES.idle;
    const br = brows || (mouth === 'sad' || eyes === 'wide' || eyes === 'tired' ? 'worried' : 'normal');
    return `<svg viewBox="0 0 300 640" overflow="visible" style="overflow:visible">
    <g filter="url(#boil)">
      <ellipse cx="150" cy="626" rx="90" ry="11" fill="#e9c9a3" opacity=".55"/>
      <path d="M134 402 L124 600 M170 402 L180 600" fill="none" ${S(5.5)}/>
      <path d="M96 612 Q100 594 124 596 L132 612 Q114 618 96 612 Z" fill="#2a3d78" ${S(4.5)}/>
      <path d="M208 612 Q204 594 180 596 L172 612 Q190 618 208 612 Z" fill="#2a3d78" ${S(4.5)}/>
      ${arm('L', p.L[0], p.L[1])}
      ${arm('R', p.R[0], p.R[1])}
      <path d="M112 226 Q112 206 134 202 L170 202 Q192 206 192 226 L198 410 L106 410 Z" fill="#fff" ${S(5.5)}/>
      <path d="M150 210 L150 406" fill="none" stroke="#c8d0dc" stroke-width="2"/>
      <path d="M136 200 L150 216 L142 224 L128 206 Z M168 200 L152 216 L160 224 L176 206 Z" fill="#fff" ${S(4)}/>
      <circle cx="146" cy="244" r="4.5" fill="${INK}"/><circle cx="146" cy="272" r="4.5" fill="${INK}"/><circle cx="146" cy="300" r="4.5" fill="${INK}"/>
      <rect x="160" y="236" width="26" height="10" rx="3" fill="url(#og)" ${S(2.5)}/>
      ${apron ? `<path d="M108 330 L196 330 L204 470 L100 470 Z" fill="#2a3d78" ${S(5)}/><path d="M108 330 L196 330 L204 470 L100 470 Z" fill="url(#hNavy)"/><path d="M104 332 Q84 350 96 380 M104 332 Q80 340 78 372" fill="none" stroke="#2a3d78" stroke-width="7" stroke-linecap="round"/>` : `<path d="M106 400 L198 400" ${S(5)}/>`}
      <path d="M150 184 L150 204" fill="none" ${S(5.5)}/>
      <path d="M88 118 Q74 120 78 138 Q82 150 94 146" fill="#fff" ${S(4.5)}/>
      <path d="M216 118 Q230 120 226 138 Q222 150 210 146" fill="#fff" ${S(4.5)}/>
      <circle cx="152" cy="126" r="64" fill="#fff" ${S(5.5)}/>
      <path d="M88 130 Q72 68 120 46 Q160 26 196 46 Q228 66 218 116 Q208 92 192 90 Q196 106 182 110 Q176 88 156 86 Q154 100 140 102 Q134 88 120 94 Q106 102 102 124 Q96 116 88 130 Z" fill="#26304d" ${S(5)}/>
      <path d="M88 130 Q72 68 120 46 Q160 26 196 46 Q228 66 218 116 Q208 92 192 90 Q196 106 182 110 Q176 88 156 86 Q154 100 140 102 Q134 88 120 94 Q106 102 102 124 Q96 116 88 130 Z" fill="url(#hHair)" opacity=".55"/>
      <path d="M120 60 Q140 48 160 56 M168 52 Q188 50 200 66" fill="none" stroke="#5b6888" stroke-width="3" stroke-linecap="round"/>
      ${EYES[eyes] || EYES.normal}
      ${BROWS[br]}
      ${MOUTH[mouth] || MOUTH.smile}
      ${sweat ? `<path d="M226 80 Q236 98 226 108 Q216 98 226 80 Z" fill="#9fd8ff" ${S(3.5)}/>` : ''}
      ${burst ? `<path d="M58 70 L30 50 M66 46 L52 14 M44 104 L10 104" fill="none" stroke="#f2a516" stroke-width="10" stroke-linecap="round"/>` : ''}
    </g></svg>`;
  };

  /* ---------------- PROPS (each returns <svg>) ---------------- */
  const wrap = (vb, inner) => `<svg viewBox="${vb}" overflow="visible" style="overflow:visible"><g filter="url(#boil)">${inner}</g></svg>`;
  const bursts = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} l-26 -26 M${x2} ${y2} l26 -26" stroke="#f2a516" stroke-width="9" stroke-linecap="round"/>`;

  A.shop = (label = 'MY SHOP') => wrap('0 0 560 600', `
    <rect x="70" y="260" width="420" height="300" fill="#fff" ${S(6)}/>
    <path d="M40 180 L520 180 L500 260 L60 260 Z" fill="#fff" ${S(6)}/>
    ${[0,1,2,3,4,5].map(i => `<path d="M${60 + i * 74} 180 L${100 + i * 74} 180 L${96 + i * 72} 260 L${66 + i * 72} 260 Z" fill="#5b8cff" ${S(4)}/><path d="M${60 + i * 74} 180 L${100 + i * 74} 180 L${96 + i * 72} 260 L${66 + i * 72} 260 Z" fill="url(#hBlue)"/>`).join('')}
    <path d="M60 260 ${Array.from({length: 7}, (_, i) => `Q${92 + i * 62} 300 ${123 + i * 62} 260`).join(' ')}" fill="#fff" ${S(5)}/>
    <rect x="110" y="70" width="340" height="86" rx="10" fill="#fff" ${S(6)}/>
    <text x="280" y="130" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="50" fill="${INK}">${label}</text>
    <path d="M190 156 L190 180 M370 156 L370 180" ${S(6)}/>
    <rect x="110" y="320" width="150" height="240" fill="#e8f1ff" ${S(5)}/><rect x="110" y="320" width="150" height="240" fill="url(#hGlass)"/>
    <rect x="300" y="320" width="150" height="130" fill="#e8f1ff" ${S(5)}/><rect x="300" y="320" width="150" height="130" fill="url(#hGlass)"/>
    <circle cx="240" cy="450" r="6" fill="${INK}"/>
    <path d="M30 562 L530 562" ${S(6)}/>
    ${bursts(120, 60, 440, 60)}`);

  A.restaurant = () => wrap('0 0 560 640', `
    <path d="M226 98 Q210 50 250 50 Q262 24 290 34 Q318 22 330 50 Q368 52 350 98 Z" fill="#fff" ${S(5)}/>
    <rect x="236" y="96" width="104" height="44" fill="#fff" ${S(5)}/>
    <path d="M266 110 L266 132 M288 108 L288 132 M310 110 L310 132" ${S(3)}/>
    <rect x="70" y="140" width="430" height="92" rx="10" fill="#fff" ${S(6)}/>
    <text x="285" y="204" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="58" fill="${INK}" letter-spacing="2">RESTAURANT</text>
    <path d="M150 232 L150 258 M420 232 L420 258" ${S(6)}/>
    <path d="M40 258 L530 258 L540 330 L30 330 Z" fill="#fff" ${S(6)}/>
    ${[0,1,2,3,4,5,6].map(i => `<path d="M${46 + i * 70} 258 L${82 + i * 70} 258 L${84 + i * 72} 330 L${40 + i * 72} 330 Z" fill="#f4b33d" ${S(4)}/><path d="M${46 + i * 70} 258 L${82 + i * 70} 258 L${84 + i * 72} 330 L${40 + i * 72} 330 Z" fill="url(#hYel)"/>`).join('')}
    <path d="M30 330 ${Array.from({length: 8}, (_, i) => `Q${50 + i * 64} 372 ${94 + i * 64} 330`).join(' ')}" fill="#fff" ${S(5)}/>
    <rect x="60" y="360" width="450" height="240" fill="#fff" ${S(6)}/>
    <rect x="90" y="380" width="390" height="210" fill="#eaf2ff" ${S(5)}/><rect x="90" y="380" width="390" height="210" fill="url(#hGlass)"/>
    <path d="M190 380 L190 590 M285 380 L285 590 M380 380 L380 590" ${S(5)}/>
    <path d="M272 470 L272 512 M298 470 L298 512" ${S(6)}/>
    ${[110, 460].map(x => `<path d="M${x - 30} 600 L${x - 22} 540 L${x + 22} 540 L${x + 30} 600 Z" fill="#2a3d78" ${S(4.5)}/><path d="M${x - 30} 600 L${x - 22} 540 L${x + 22} 540 L${x + 30} 600 Z" fill="url(#hNavy)"/>
      <path d="M${x} 540 Q${x - 40} 500 ${x - 46} 470 Q${x - 10} 490 ${x} 540 Q${x + 4} 480 ${x - 4} 450 Q${x + 26} 486 ${x} 540 Q${x + 36} 500 ${x + 48} 476 Q${x + 34} 520 ${x} 540 Z" fill="#5fb36e" ${S(4)}/>`).join('')}
    <path d="M20 604 L550 604" ${S(6)}/>
    ${bursts(190, 70, 390, 70)}`);

  A.phoneSearch = () => wrap('0 0 360 640', `
    <rect x="30" y="20" width="300" height="600" rx="44" fill="#fff" ${S(7)}/>
    <rect x="52" y="70" width="256" height="500" rx="16" fill="#f5f8ff" ${S(4)}/>
    <rect x="140" y="38" width="80" height="12" rx="6" fill="${INK}"/>
    <rect x="70" y="100" width="220" height="56" rx="28" fill="#fff" ${S(4.5)}/>
    <circle cx="104" cy="128" r="12" fill="none" ${S(4)}/><path d="M113 137 L124 148" ${S(4)}/>
    <path d="M140 128 L250 128" stroke="#c3cad8" stroke-width="8" stroke-linecap="round"/>
    <text x="180" y="300" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="120" fill="#d94b4b">0</text>
    <text x="180" y="350" text-anchor="middle" font-family="Cairo" font-weight="800" font-size="30" fill="#6b7280">résultats</text>
    <path d="M100 420 L260 420 M100 460 L220 460 M100 500 L240 500" stroke="#e1e6ef" stroke-width="12" stroke-linecap="round"/>`);

  A.question = () => wrap('0 0 120 160', `<text x="60" y="130" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="150" fill="${INK}">?</text>`);

  A.paper = (r = 0) => wrap('0 0 120 150', `<g transform="rotate(${r} 60 75)"><path d="M14 8 L86 8 L106 28 L106 142 L14 142 Z" fill="#fff" ${S(4.5)}/><path d="M86 8 L86 28 L106 28" fill="none" ${S(4)}/><path d="M30 50 L90 50 M30 72 L90 72 M30 94 L80 94 M30 116 L70 116" stroke="#9aa3b5" stroke-width="5" stroke-linecap="round"/></g>`);

  A.notebook = () => wrap('0 0 360 300', `
    <rect x="30" y="30" width="300" height="240" rx="12" fill="#fff6e0" ${S(6)}/>
    <path d="M180 30 L180 270" ${S(5)}/>
    ${[0,1,2,3,4,5].map(i => `<circle cx="180" cy="${54 + i * 38}" r="7" fill="#fff" ${S(3)}/>`).join('')}
    ${[0,1,2,3].map(i => `<path d="M56 ${80 + i * 44} q20 -10 40 0 t40 0 t40 -4" fill="none" stroke="#7d8699" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${[0,1,2,3].map(i => `<path d="M206 ${80 + i * 44} q20 -8 40 0 t50 2" fill="none" stroke="#7d8699" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <path d="M230 200 L300 250 M300 200 L230 250" stroke="#d94b4b" stroke-width="7" stroke-linecap="round"/>`);

  A.pile = () => wrap('0 0 420 300', `
    <path d="M30 280 Q60 120 210 90 Q360 120 390 280 Z" fill="#fff" ${S(6)}/>
    ${[[90,220,-12],[150,170,8],[220,150,-6],[290,200,14],[180,230,-3],[120,260,20],[260,250,-15],[330,262,6]].map(([x,y,r]) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 34}" y="${y - 24}" width="68" height="48" fill="#fff" ${S(4)}/><path d="M${x - 22} ${y - 8} l44 0 M${x - 22} ${y + 6} l32 0" stroke="#9aa3b5" stroke-width="4"/></g>`).join('')}`);

  A.laptopSite = () => wrap('0 0 600 440', `
    <rect x="80" y="20" width="440" height="300" rx="16" fill="#fff" ${S(7)}/>
    <rect x="100" y="40" width="400" height="260" rx="6" fill="#f3f7ff" ${S(4)}/>
    <path d="M100 74 L500 74" ${S(4)}/><circle cx="120" cy="57" r="6" fill="#f87171"/><circle cx="140" cy="57" r="6" fill="#fbbf24"/><circle cx="160" cy="57" r="6" fill="#34d399"/>
    <rect x="120" y="92" width="200" height="22" rx="6" fill="${INK}"/>
    <rect x="120" y="124" width="150" height="14" rx="6" fill="#9aa3b5"/>
    <rect x="120" y="152" width="110" height="36" rx="18" fill="#5b8cff" ${S(3.5)}/>
    <rect x="340" y="88" width="140" height="110" rx="10" fill="#cfe0ff" ${S(4)}/><rect x="340" y="88" width="140" height="110" rx="10" fill="url(#hBlue)"/>
    ${[0,1,2].map(i => `<rect x="${120 + i * 126}" y="210" width="110" height="76" rx="8" fill="#fff" ${S(3.5)}/><rect x="${130 + i * 126}" y="220" width="90" height="34" rx="5" fill="${['#ffd88a','#bfe9cf','#ffc2c2'][i]}"/>`).join('')}
    <path d="M40 330 L560 330 L520 380 L80 380 Z" fill="#fff" ${S(7)}/>
    <path d="M250 352 L350 352" ${S(5)}/>`);

  A.sunMoon = () => wrap('0 0 300 140', `
    <circle cx="70" cy="70" r="34" fill="#ffd24d" ${S(5)}/>${[0,45,90,135,180,225,270,315].map(a => `<path d="M${70 + Math.cos(a*Math.PI/180)*46} ${70 + Math.sin(a*Math.PI/180)*46} L${70 + Math.cos(a*Math.PI/180)*60} ${70 + Math.sin(a*Math.PI/180)*60}" ${S(5)}/>`).join('')}
    <path d="M250 30 A44 44 0 1 0 262 110 A34 34 0 1 1 250 30 Z" fill="#c9d6ff" ${S(5)}/>`);

  A.monitorDash = () => wrap('0 0 600 520', `
    <rect x="40" y="20" width="520" height="350" rx="18" fill="#fff" ${S(7)}/>
    <rect x="62" y="42" width="476" height="306" rx="8" fill="#f6f8fc" ${S(4)}/>
    <rect x="62" y="42" width="80" height="306" fill="#e3e9ff" ${S(4)}/>
    ${[0,1,2,3].map(i => `<rect x="82" y="${70 + i * 54}" width="40" height="30" rx="6" fill="${i === 0 ? '#5b8cff' : '#fff'}" ${S(3)}/>`).join('')}
    ${[0,1,2].map(i => `<rect x="${162 + i * 124}" y="62" width="110" height="64" rx="10" fill="#fff" ${S(3.5)}/><text x="${217 + i * 124}" y="108" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="28" fill="${['#2f8a4b','#4f74d8','#e59a12'][i]}">${['+24%','1,280','98%'][i]}</text>`).join('')}
    ${[60,95,80,130,115,160,190].map((h, i) => `<rect class="dbar" data-h="${h}" x="${172 + i * 40}" y="${330 - h}" width="26" height="${h}" fill="#7da2ff" ${S(3.5)}/><rect x="${172 + i * 40}" y="${330 - h}" width="26" height="${h}" fill="url(#hBlue)"/>`).join('')}
    <path d="M172 250 L212 230 L252 240 L292 196 L332 206 L372 160 L432 140" fill="none" stroke="#f2a516" stroke-width="6" stroke-linecap="round"/>
    <path d="M260 370 L340 370 L360 440 L240 440 Z" fill="#fff" ${S(6)}/>
    <path d="M190 446 L410 446" ${S(7)}/>`);

  A.car = () => wrap('0 0 600 300', `
    <path d="M40 200 Q40 150 90 140 L170 82 Q200 62 250 62 L360 62 Q400 64 430 92 L480 138 Q550 146 560 190 L560 220 L40 220 Z" fill="#5b8cff" ${S(6)}/>
    <path d="M40 200 Q40 150 90 140 L170 82 Q200 62 250 62 L360 62 Q400 64 430 92 L480 138 Q550 146 560 190 L560 220 L40 220 Z" fill="url(#hBlue)"/>
    <path d="M186 96 Q206 80 250 80 L290 80 L290 138 L120 140 Z" fill="#eaf2ff" ${S(5)}/><path d="M310 80 L362 80 Q392 82 414 104 L444 138 L310 138 Z" fill="#eaf2ff" ${S(5)}/>
    <path d="M300 150 L300 210" ${S(4)}/><path d="M340 160 L366 160" ${S(4)}/>
    <rect x="530" y="160" width="26" height="14" rx="6" fill="#ffe38a" ${S(3)}/>
    ${[150, 450].map(x => `<g class="wheel" data-x="${x}"><circle cx="${x}" cy="222" r="46" fill="#2b3040" ${S(6)}/><circle cx="${x}" cy="222" r="22" fill="#fff" ${S(4)}/><path d="M${x - 20} 222 L${x + 20} 222 M${x} 202 L${x} 242" ${S(4)}/></g>`).join('')}
    <path d="M10 270 L590 270" ${S(5)}/>`);

  A.calendar = () => wrap('0 0 300 300', `
    <rect x="20" y="40" width="260" height="240" rx="18" fill="#fff" ${S(6)}/>
    <path d="M20 100 L280 100" ${S(5)}/><rect x="20" y="40" width="260" height="60" rx="18" fill="#ff8f8f" ${S(5)}/>
    <path d="M80 20 L80 62 M220 20 L220 62" ${S(8)}/>
    ${Array.from({length: 15}, (_, i) => `<rect class="calc" x="${44 + (i % 5) * 46}" y="${118 + Math.floor(i / 5) * 50}" width="34" height="34" rx="8" fill="#fff" ${S(3.5)}/>`).join('')}
    ${[6,7,8].map(i => `<path class="calk" d="M${50 + (i % 5) * 46} ${136 + Math.floor(i / 5) * 50} l9 9 l16 -18" fill="none" stroke="#2f8a4b" stroke-width="6" stroke-linecap="round"/>`).join('')}`);

  A.agency = () => wrap('0 0 420 300', `
    <rect x="30" y="90" width="360" height="190" fill="#fff" ${S(6)}/>
    <rect x="60" y="20" width="300" height="70" rx="10" fill="#fff" ${S(6)}/>
    <text x="210" y="70" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="40" fill="${INK}">CAR RENTAL</text>
    <rect x="60" y="130" width="140" height="150" fill="#eaf2ff" ${S(5)}/><rect x="60" y="130" width="140" height="150" fill="url(#hGlass)"/>
    <rect x="230" y="130" width="130" height="90" fill="#eaf2ff" ${S(5)}/><rect x="230" y="130" width="130" height="90" fill="url(#hGlass)"/>
    <path d="M10 282 L410 282" ${S(6)}/>`);

  A.tabletPOS = () => wrap('0 0 520 380', `
    <rect x="20" y="20" width="480" height="320" rx="30" fill="#fff" ${S(7)}/>
    <rect x="44" y="44" width="432" height="272" rx="10" fill="#f6f8fc" ${S(4)}/>
    ${Array.from({length: 6}, (_, i) => `<rect class="posT" x="${64 + (i % 3) * 92}" y="${64 + Math.floor(i / 3) * 112}" width="78" height="96" rx="12" fill="#fff" ${S(3.5)}/><text x="${103 + (i % 3) * 92}" y="${122 + Math.floor(i / 3) * 112}" text-anchor="middle" font-size="44" font-family="Noto Color Emoji">${['☕','🍔','🍕','🥤','🍟','🥗'][i]}</text>`).join('')}
    <rect x="344" y="64" width="112" height="232" rx="12" fill="#fff" ${S(3.5)}/>
    ${[0,1,2,3].map(i => `<path class="posL" d="M358 ${96 + i * 34} L440 ${96 + i * 34}" stroke="#9aa3b5" stroke-width="7" stroke-linecap="round"/>`).join('')}
    <rect x="356" y="248" width="88" height="36" rx="12" fill="#5b8cff" ${S(3.5)}/>`);

  A.phoneApp = () => wrap('0 0 360 640', `
    <rect x="30" y="20" width="300" height="600" rx="44" fill="#fff" ${S(7)}/>
    <rect x="52" y="70" width="256" height="500" rx="16" fill="#f5f8ff" ${S(4)}/>
    <rect x="140" y="38" width="80" height="12" rx="6" fill="${INK}"/>
    <rect x="72" y="92" width="216" height="120" rx="18" fill="#7da2ff" ${S(4)}/><rect x="72" y="92" width="216" height="120" rx="18" fill="url(#hBlue)"/>
    <text x="180" y="166" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="40" fill="#fff">-30%</text>
    ${[0,1,2,3].map(i => `<rect class="appC" x="${72 + (i % 2) * 112}" y="${232 + Math.floor(i / 2) * 136}" width="104" height="122" rx="14" fill="#fff" ${S(3.5)}/><rect x="${82 + (i % 2) * 112}" y="${242 + Math.floor(i / 2) * 136}" width="84" height="60" rx="8" fill="${['#ffd88a','#bfe9cf','#ffc2c2','#cfe0ff'][i]}"/>`).join('')}
    <path d="M52 512 L308 512" ${S(4)}/>${[0,1,2,3].map(i => `<circle cx="${92 + i * 58}" cy="540" r="10" fill="${i === 0 ? '#5b8cff' : '#fff'}" ${S(3)}/>`).join('')}`);

  A.icon = (k) => {
    const m = {
      bulb: `<circle cx="70" cy="62" r="40" fill="#ffe27a" ${S(5)}/><rect x="52" y="100" width="36" height="26" rx="4" fill="#cfd5e0" ${S(4.5)}/><path d="M58 70 Q70 84 82 70" fill="none" ${S(4)}/><path d="M70 6 L70 -10 M14 30 L2 20 M126 30 L138 20" stroke="#f2a516" stroke-width="7" stroke-linecap="round"/>`,
      pencil: `<path d="M24 116 L36 84 L104 16 L124 36 L56 104 Z" fill="#ffd24d" ${S(5)}/><path d="M24 116 L36 84 L56 104 Z" fill="#f6dcc0" ${S(4)}/><path d="M92 28 L112 48" ${S(5)}/>`,
      code: `<rect x="6" y="14" width="128" height="100" rx="12" fill="#2b3040" ${S(5)}/><path d="M50 46 L32 64 L50 82 M90 46 L108 64 L90 82 M78 40 L62 88" fill="none" stroke="#7fe3ff" stroke-width="7" stroke-linecap="round"/>`,
      rocket: `<path d="M70 4 Q110 30 104 86 L36 86 Q30 30 70 4 Z" fill="#fff" ${S(5)}/><circle cx="70" cy="46" r="14" fill="#7fd3ff" ${S(4)}/><path d="M36 64 L14 96 L40 92 M104 64 L126 96 L100 92" fill="#ff8f8f" ${S(4.5)}/><path d="M52 90 Q70 136 88 90" fill="#ffb347" ${S(4)}/>`,
    }[k];
    return wrap('0 -14 140 150', m);
  };

  A.chart = () => wrap('0 0 420 380', `
    <path d="M40 20 L40 340 L400 340" fill="none" ${S(6)}/>
    ${[70,120,180,250].map((h, i) => `<rect class="gbar" data-h="${h}" x="${80 + i * 80}" y="${330 - h}" width="54" height="${h}" fill="${['#9fc0ff','#7da2ff','#5b8cff','#38bdf8'][i]}" ${S(4.5)}/><rect x="${80 + i * 80}" y="${330 - h}" width="54" height="${h}" fill="url(#hBlue)"/>`).join('')}
    <path class="garrow" d="M70 250 L170 190 L250 200 L370 70" fill="none" stroke="#e5484d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M336 66 L376 64 L370 104" fill="none" stroke="#e5484d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`);
})();
