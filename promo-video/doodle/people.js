// original stick-figure people (doodle style)
(function () {
  const INK = '#1d2130';
  const L = (x1, y1, x2, y2, w = 6) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
  const PL = (pts, w = 6) => `<path d="M${pts.map(p => p.join(' ')).join(' L')}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const POSE = {
    stand:   { la: [[100, 125], [74, 168], [66, 210]], ra: [[100, 125], [126, 168], [134, 210]] },
    wave:    { la: [[100, 125], [74, 168], [66, 210]], ra: [[100, 125], [140, 100], [152, 52]] },
    happy:   { la: [[100, 125], [66, 90], [52, 44]], ra: [[100, 125], [134, 90], [148, 44]] },
    stressed:{ la: [[100, 125], [52, 110], [66, 48]], ra: [[100, 125], [148, 110], [134, 48]] },
    shrug:   { la: [[100, 125], [62, 150], [44, 118]], ra: [[100, 125], [138, 150], [156, 118]] },
    browse:  { la: [[100, 125], [80, 168], [116, 158]], ra: [[100, 125], [128, 168], [128, 154]] },
    phone:   { la: [[100, 125], [74, 168], [66, 210]], ra: [[100, 125], [140, 150], [132, 98]] },
    tray:    { la: [[100, 125], [74, 168], [66, 210]], ra: [[100, 125], [140, 150], [170, 128]] },
    tablet:  { la: [[100, 125], [76, 160], [92, 170]], ra: [[100, 125], [124, 160], [140, 160]] },
    point:   { la: [[100, 125], [74, 168], [66, 210]], ra: [[100, 125], [150, 120], [190, 112]] },
    thumbs:  { la: [[100, 125], [74, 168], [66, 210]], ra: [[100, 125], [140, 150], [146, 106]] },
    angry:   { la: [[100, 125], [76, 160], [112, 176]], ra: [[100, 125], [124, 160], [88, 176]] },
  };
  const MOUTH = {
    happy: `<path d="M86 70 Q100 84 114 70" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
    grin: `<path d="M84 68 Q100 92 116 68 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
    sad: `<path d="M86 80 Q100 68 114 80" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
    flat: `<path d="M88 76 L112 75" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
    open: `<ellipse cx="100" cy="76" rx="8" ry="10" fill="${INK}"/>`,
  };
  window.person = function ({ pose = 'stand', mood = 'happy', sit = false, hat = false, apron = false, shirt = null, sweat = false, angryBrows = false, item = '' } = {}) {
    const p = POSE[pose] || POSE.stand;
    const eyes = mood === 'grin' || mood === 'happy' && pose === 'happy'
      ? `<path d="M80 56 Q86 48 92 56 M108 56 Q114 48 120 56" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
      : `<circle cx="87" cy="54" r="5.5" fill="${INK}"/><circle cx="113" cy="54" r="5.5" fill="${INK}"/>`;
    const brows = angryBrows ? `<path d="M78 40 L94 46 M122 40 L106 46" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
      : (mood === 'sad' ? `<path d="M78 46 L94 40 M122 46 L106 40" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : '');
    const chair = sit ? `<path d="M62 120 Q60 116 66 116 L74 116 L76 222" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M58 226 L164 226 L164 242 L58 242 Z" fill="#c98b5a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M58 226 L164 226 L164 242 L58 242 Z" fill="url(#hBrown)"/><path d="M68 242 L64 332 M154 242 L158 332 M72 150 L72 222" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="60" y="112" width="20" height="112" rx="6" fill="#c98b5a" stroke="${INK}" stroke-width="6"/>` : '';
    const legs = sit ? PL([[100, 220], [158, 222], [160, 330]]) + PL([[100, 220], [148, 230], [146, 330]]) + `<path d="M160 330 l18 0 M146 330 l18 0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`
      : PL([[100, 222], [78, 330]]) + PL([[100, 222], [122, 330]]) + `<path d="M78 330 l-16 2 M122 330 l16 2" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    const sh = shirt ? `<path d="M80 108 Q100 98 120 108 L124 200 L76 200 Z" fill="${shirt}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M80 108 Q100 98 120 108 L124 200 L76 200 Z" fill="url(#hBlue)" opacity=".5"/>` : '';
    const ap = apron ? `<path d="M84 150 L116 150 L122 224 L78 224 Z" fill="#2a3d78" stroke="${INK}" stroke-width="4"/><path d="M84 150 L116 150 L122 224 L78 224 Z" fill="url(#hNavy)"/>` : '';
    const ht = hat ? `<path d="M70 28 Q56 8 76 0 Q84 -16 100 -10 Q116 -16 124 0 Q144 8 130 28 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="72" y="24" width="56" height="14" rx="3" fill="#fff" stroke="${INK}" stroke-width="5"/>` : '';
    const hand = p.ra[2];
    let it = '';
    if (item === 'phone') it = `<rect x="${hand[0] - 14}" y="${hand[1] - 32}" width="28" height="46" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="${hand[0] - 8}" y="${hand[1] - 24}" width="16" height="24" fill="#ffc83d"/>`;
    if (item === 'play') it = `<g transform="rotate(-12 122 148)"><rect x="104" y="122" width="36" height="54" rx="7" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="110" y="130" width="24" height="34" rx="2" fill="#bfe0ff"/><rect x="113" y="134" width="8" height="8" fill="#ffc83d"/><rect x="123" y="134" width="8" height="8" fill="#ff9a7a"/><rect x="113" y="146" width="18" height="5" fill="#5b8cff"/></g><circle cx="128" cy="154" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
    if (item === 'tray') it = `<ellipse cx="${hand[0]}" cy="${hand[1] - 6}" rx="38" ry="8" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${hand[0] - 20} ${hand[1] - 12} Q${hand[0]} ${hand[1] - 44} ${hand[0] + 20} ${hand[1] - 12} Z" fill="#ffc83d" stroke="${INK}" stroke-width="4"/>`;
    if (item === 'tablet') it = `<rect x="70" y="140" width="80" height="56" rx="7" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="80" y="150" width="26" height="16" fill="#ffc83d"/><rect x="112" y="150" width="26" height="16" fill="#ffc83d"/><rect x="80" y="172" width="58" height="6" fill="#9aa3b5"/>`;
    if (item === 'cash') it = `<rect x="${hand[0] - 26}" y="${hand[1] - 18}" width="52" height="30" rx="4" fill="#9fe0a8" stroke="${INK}" stroke-width="4"/><circle cx="${hand[0]}" cy="${hand[1] - 3}" r="7" fill="none" stroke="${INK}" stroke-width="3"/>`;
    const sw = sweat ? `<path d="M140 30 Q148 44 140 52 Q132 44 140 30 Z" fill="#8fd0ff" stroke="${INK}" stroke-width="3"/><path d="M58 40 Q64 52 58 58 Q52 52 58 40 Z" fill="#8fd0ff" stroke="${INK}" stroke-width="3"/>` : '';
    const arms = PL(p.la) + PL(p.ra) + `<circle cx="${p.la[2][0]}" cy="${p.la[2][1]}" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="${hand[0]}" cy="${hand[1]}" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
    return `<svg viewBox="0 -30 200 380" overflow="visible" style="width:100%;height:100%"><g filter="url(#boil)">
      <ellipse cx="100" cy="338" rx="44" ry="7" fill="#000" opacity=".08"/>
      ${chair}${legs}${L(100, 98, 100, 222)}${sh}${ap}${arms}${it}
      <circle cx="100" cy="62" r="38" fill="#fff" stroke="${INK}" stroke-width="6"/>${ht}${eyes}${brows}${MOUTH[mood] || MOUTH.happy}${sw}
    </g></svg>`;
  };
})();
