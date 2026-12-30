/* Merge Garden: every picture of an item, a source or a visitor. All drawn in code, all our own.
   Each picture sits in a 100 x 100 square. */
(function () {
  'use strict';
  const defs = {}; let n = 0;
  // Colour blends, made once and shared.
  function blend(kind, a, b) {
    const key = kind + a + b;
    if (!defs[key]) {
      const id = 'g' + (n++);
      const stops = `<stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>`;
      defs[key] = { id, svg: kind === 'r'
        ? `<radialGradient id="${id}" cx=".36" cy=".3" r=".8">${stops}</radialGradient>`
        : `<linearGradient id="${id}" x1="0" y1="0" x2="${kind === 'h' ? 1 : 0}" y2="${kind === 'h' ? 0 : 1}">${stops}</linearGradient>` };
    }
    return `url(#${defs[key].id})`;
  }
  const R = (a, b) => blend('r', a, b), V = (a, b) => blend('v', a, b), H = (a, b) => blend('h', a, b);
  const at = (x, y, rot, k, inner) => `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${k || 1})">${inner}</g>`;
  const el = (x, y, rx, ry, fill, more) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more || ''}/>`;
  const p = (d, fill, more) => `<path d="${d}" fill="${fill}" ${more || ''}/>`;
  const line = (d, col, w, more) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more || ''}/>`;
  const shade = (w, y, x) => el(x || 50, y || 89, w || 28, 5, '#2b3a1c', 'opacity=".16"');
  const shine = (x, y, rx, ry, rot) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".45" transform="rotate(${rot || 0} ${x} ${y})"/>`;

  const GREEN = () => V('#9fd070', '#4f9a4a'), DEEP = () => V('#6fb35c', '#2f7a45');
  const WOOD = () => V('#d9a56a', '#a8713c'), DARKWOOD = () => V('#a8713c', '#7d4f28');
  const METAL = () => H('#dfe9ec', '#93a9b1'), CLAY = () => H('#ec9a6c', '#c4643f');

  const leaf = (x, y, len, w, rot, fill) => at(x, y, rot, 1,
    p(`M0 0 C${len * .25} ${-w} ${len * .75} ${-w} ${len} 0 C${len * .75} ${w} ${len * .25} ${w} 0 0Z`, fill || GREEN()) +
    line(`M${len * .1} 0 L${len * .82} 0`, '#ffffff', 1.3, 'opacity=".45"'));
  const petals = (count, dist, rx, ry, fill, off) => Array.from({ length: count }, (_, i) =>
    `<ellipse cx="0" cy="${-dist}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${i * 360 / count + (off || 0)})"/>`).join('');
  const daisy = (x, y, k, rot) => at(x, y, rot, k,
    petals(12, 14, 4.6, 11, '#e4e9f2', 15) + petals(12, 13, 4.4, 10.5, '#ffffff') +
    `<circle r="7.6" fill="${R('#ffe27a', '#f0a92e')}"/>` + shine(-2, -3, 2.4, 1.6));
  const tulip = (x, y, k, rot, a, b) => at(x, y, rot, k,
    p('M-12 -8 C-15 8 -8 16 0 16 C8 16 15 8 12 -8 L6 0 L0 -12 L-6 0Z', V(a, b)) +
    p('M-6 0 L0 -12 L6 0 C7 8 4 15 0 16 C-4 15 -7 8 -6 0Z', a, 'opacity=".75"') + shine(-7, 3, 1.8, 5, 8));
  const rose = (x, y, k, a, b) => at(x, y, 0, k,
    petals(5, 11, 12, 11, b) + petals(5, 7, 10, 9, a, 36) + `<circle r="10" fill="${R(a, b)}"/>` +
    line('M-6 1 C-6 -7 6 -7 6 0 C6 6 -3 6 -3 1 C-3 -3 3 -3 2.6 0', b, 2) + shine(-7, -9, 4, 2.4, -30));
  const soil = () => el(50, 82, 27, 10, V('#9b6b45', '#6b4429')) + el(50, 79, 20, 5, '#b07c52', 'opacity=".6"') +
    '<circle cx="38" cy="83" r="1.8" fill="#c99a70"/><circle cx="61" cy="85" r="1.6" fill="#c99a70"/>';

  const seed = (x, y, rot) => at(x, y, rot, 1, p('M0 -17 C11 -6 11 14 0 16 C-11 14 -11 -6 0 -17Z', R('#f3d9a4', '#b98144')) +
    line('M-4 -3 C-5 4 -4 9 -2 12 M4 -3 C5 4 4 9 2 12 M0 -10 L0 12', '#8a5a2c', 1.5, 'opacity=".55"') + shine(-4, -3, 1.6, 4, 12));

  const pot = (x, y, k) => at(x, y, 0, k, p('M-20 -12 L20 -12 L14 24 Q0 28 -14 24Z', CLAY()) +
    `<rect x="-24" y="-22" width="48" height="13" rx="4" fill="${H('#f5ab7e', '#cf7049')}"/>` +
    el(0, -21, 21, 3.6, '#7a4a30') + shine(-12, 6, 2.4, 9, 6));

  const pumpkin = (x, y, k) => at(x, y, 0, k,
    el(-17, 2, 14, 20, R('#ffb95e', '#e07a22')) + el(17, 2, 14, 20, R('#ffb95e', '#d56e1c')) +
    el(-8, 2, 13, 22, R('#ffc46f', '#ea8529')) + el(9, 2, 13, 22, R('#ffc46f', '#e57e25')) + el(0, 3, 10, 22, R('#ffd083', '#f0902f')) +
    p('M-4 -18 C-4 -27 2 -31 8 -31 L9 -26 C5 -26 4 -23 4 -18Z', DEEP()) + shine(-12, -8, 3, 6, 18));
  const carrot = (x, y, k, rot) => at(x, y, rot, k,
    leaf(0, -16, 22, 5, -115) + leaf(0, -16, 25, 5, -90) + leaf(0, -16, 22, 5, -62) +
    p('M-12 -13 C-10 -21 10 -21 12 -13 C12 4 4 22 0 32 C-4 22 -12 4 -12 -13Z', H('#ffab4d', '#ee7320')) +
    line('M-10 -5 L-3 -4 M10 3 L3 4 M-6 11 L-1 12', '#c9560f', 1.7, 'opacity=".6"') + shine(-5, -8, 2, 6, 6));
  const tomato = (x, y, k) => at(x, y, 0, k, el(0, 3, 24, 21, R('#ff8a70', '#d8322c')) +
    [0, 72, 144, 216, 288].map(r => at(0, -14, r, 1, p('M0 0 C3 -5 3 -10 0 -14 C-3 -10 -3 -5 0 0Z', '#4f9a4a'))).join('') +
    line('M0 -14 L2 -23', '#3d8244', 3) + shine(-11, -3, 4, 6, 28));

  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5b4a44"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="${METAL()}"/><circle cx="${x}" cy="${y}" r="${r * .2}" fill="#5b4a44"/>`;

  const ITEMS = {
    flower: [
      () => shade(24, 82) + seed(35, 58, -22) + seed(65, 60, 24) + seed(50, 48, 2),
      () => shade(28, 90) + soil() + line('M50 80 C50 70 49 62 50 54', '#5da552', 4) + leaf(50, 56, 25, 9, -148) + leaf(50, 56, 25, 9, -32),
      () => shade(28, 90) + soil() + line('M50 80 C49 60 51 44 50 28', '#4f9a4a', 4.5) + leaf(50, 66, 28, 9, -160, DEEP()) + leaf(50, 66, 28, 9, -20, DEEP()) +
        leaf(50, 48, 25, 8, -145) + leaf(50, 48, 25, 8, -35) + leaf(50, 32, 18, 6, -115) + leaf(50, 32, 18, 6, -65),
      () => shade(22) + line('M50 88 C49 70 51 58 50 44', '#4f9a4a', 5) + leaf(50, 78, 30, 9, -152, DEEP()) + leaf(50, 72, 30, 9, -30, DEEP()) +
        p('M50 9 C67 22 67 44 50 50 C33 44 33 22 50 9Z', R('#ffc1d6', '#e4648f')) + p('M50 9 C55 24 54 40 50 50 C44 40 44 24 50 9Z', '#f58fb1', 'opacity=".8"') +
        p('M33 34 C38 38 44 42 50 38 C56 42 62 38 67 34 C67 48 58 54 50 54 C42 54 33 48 33 34Z', GREEN()) + shine(42, 25, 2.6, 7, 12),
      () => shade(22) + line('M50 88 C49 74 51 64 50 48', '#4f9a4a', 5) + leaf(50, 80, 28, 8, -156, DEEP()) + leaf(50, 76, 28, 8, -26, DEEP()) + daisy(50, 36, 1.18, 0),
      () => shade(26) + line('M50 88 L50 44 M48 88 C42 74 32 66 28 54 M52 88 C58 74 68 66 72 54', '#4f9a4a', 4.5) +
        leaf(47, 88, 40, 8, -128, DEEP()) + leaf(53, 88, 40, 8, -52, DEEP()) +
        tulip(27, 42, 1, -14, '#ffd45e', '#f0a02c') + tulip(73, 42, 1, 14, '#c79af0', '#8b5cc7') + tulip(50, 30, 1.18, 0, '#ff8f8a', '#df4353'),
      () => shade(24) + line('M50 90 L50 56', '#3f8a48', 5) + leaf(50, 82, 32, 11, -160, DEEP()) + leaf(50, 78, 32, 11, -20, DEEP()) +
        leaf(50, 54, 38, 11, -200) + leaf(50, 54, 38, 11, 20) + rose(50, 40, 1.35, '#ff9fae', '#d93a63'),
      () => shade(24, 93) + leaf(50, 50, 42, 10, -160, DEEP()) + leaf(50, 50, 42, 10, -20, DEEP()) + leaf(50, 40, 38, 9, -90) + leaf(50, 44, 38, 9, -125) + leaf(50, 44, 38, 9, -55) +
        daisy(26, 38, .72, 10) + daisy(74, 38, .72, 4) + tulip(37, 20, .8, -10, '#ffd45e', '#f0a02c') + tulip(64, 20, .8, 10, '#c79af0', '#8b5cc7') + rose(50, 40, .95, '#ffa3b1', '#dc4068') +
        p('M24 50 Q50 64 76 50 L58 92 Q50 95 42 92Z', V('#fff6e4', '#f0d3a7')) + p('M24 50 Q38 58 50 58 L46 93 L42 92Z', '#ffffff', 'opacity=".55"') +
        p('M50 73 C40 64 34 70 38 78 C42 81 47 77 50 74 C53 77 58 81 62 78 C66 70 60 64 50 73Z', '#6fb7d6') + line('M49 74 L44 88 M51 74 L56 88', '#4c9cbe', 3)
    ],
    shed: [
      () => shade(26, 84) + line('M68 70 C80 74 84 82 76 86', '#b98a4b', 3.4) + `<circle cx="49" cy="56" r="27" fill="${R('#f3d8a2', '#b98a4b')}"/>` +
        line('M26 48 C38 36 58 34 73 46 M23 57 C37 44 62 43 76 57 M27 68 C38 55 62 54 73 67 M37 32 C31 46 32 66 41 81 M50 29 C44 46 45 68 53 83', '#93672f', 2, 'opacity=".55"') + shine(38, 41, 6, 3.4, -36),
      () => shade(28, 88) + [[31, -10, '#f6e3ba'], [69, 10, '#d5e9bd'], [50, 0, '#fff7e2']].map(([x, r, c]) => at(x, 50, r, 1,
        p('M-10 -28 L10 -28 L10 22 L0 38 L-10 22Z', c) + p('M4 -28 L10 -28 L10 22 L0 38Z', '#a57b46', 'opacity=".16"') +
        line('M0 -16 L0 -2', '#5da552', 2) + leaf(0, -8, 8, 3, -35) + leaf(0, -8, 8, 3, -145) + line('M-5 8 L5 8 M-4 14 L3 14', '#a57b46', 1.6))).join(''),
      () => shade(24, 86) + pot(50, 54, 1.25),
      () => shade(20, 90) + at(50, 50, 32, 1.12, p('M-13 6 L13 6 C14 24 6 36 0 42 C-6 36 -14 24 -13 6Z', METAL()) + line('M0 11 L0 33', '#7d939b', 2) +
        `<rect x="-3.5" y="-8" width="7" height="16" rx="2" fill="#8ea3ab"/>` + `<rect x="-7" y="-40" width="14" height="34" rx="7" fill="${H('#e8b06f', '#a8683a')}"/>` +
        '<rect x="-7" y="-14" width="14" height="6" rx="2" fill="#d9504e"/>' + shine(-3, -27, 1.8, 8)),
      () => shade(30, 88) + line('M34 38 C34 12 66 12 66 38', '#3b8fa3', 6) + line('M34 52 C12 44 10 78 32 78', '#3b8fa3', 6) +
        p('M64 66 L86 38 L91 42 L70 82Z', H('#6cc3cf', '#3f97aa')) + el(88, 37, 8, 5, '#2f7f94', 'transform="rotate(38 88 37)"') +
        p('M30 38 L70 38 L74 84 Q50 90 26 84Z', H('#8edbe0', '#3f9fb2')) + el(50, 38, 20, 5, '#2f7f94') + daisy(49, 64, .55, 0) + shine(35, 60, 2.6, 13, 4),
      () => shade(34, 88) + line('M20 58 C22 14 78 14 80 58', '#a8713c', 6) + tulip(33, 40, .85, -12, '#ff8f8a', '#df4353') + tulip(67, 40, .85, 12, '#ffd45e', '#f0a02c') +
        leaf(50, 54, 30, 8, -120) + leaf(50, 54, 30, 8, -60) + daisy(50, 40, .8, 0) + p('M14 54 L86 54 L77 84 Q50 90 23 84Z', WOOD()) +
        line('M18 65 L82 65 M21 75 L79 75', '#8f5c2d', 2, 'opacity=".6"') + '<rect x="11" y="50" width="78" height="8" rx="4" fill="#c08748"/>',
      () => shade(36, 91) + line('M60 66 L93 48', '#a8713c', 5) + line('M64 68 L70 88', '#8f5c2d', 5) + wheel(25, 77, 12) +
        leaf(40, 44, 24, 8, -120) + leaf(60, 44, 24, 8, -60) + daisy(34, 38, .7, 0) + rose(51, 33, .72, '#ffa3b1', '#dc4068') + daisy(68, 39, .66, 9) +
        p('M12 44 L84 44 L70 72 L30 72Z', V('#7cc58c', '#3b8a5c')) + '<rect x="9" y="41" width="78" height="7" rx="3.5" fill="#a3dba6"/>' + shine(34, 57, 10, 2.6, 0)
    ],
    wild: [
      () => shade(24, 86) + at(24, 74, -45, 1, p('M0 0 C10 -26 44 -30 72 0 C44 30 10 26 0 0Z', R('#c4e58a', '#5da552')) +
        line('M-8 0 L62 0 M16 0 L26 -13 M16 0 L26 13 M32 0 L43 -12 M32 0 L43 12', '#ffffff', 2, 'opacity=".55"')),
      () => shade(27, 84) + line('M30 74 L24 82 M50 78 L50 86 M70 74 L76 82', '#3a3230', 4) + `<circle cx="50" cy="32" r="14" fill="#3a3230"/>` +
        line('M44 21 C42 14 38 12 34 13 M56 21 C58 14 62 12 66 13', '#3a3230', 3) + el(50, 56, 29, 26, R('#ff8566', '#d0302b')) + line('M50 31 L50 82', '#3a3230', 3) +
        [[36, 48, 5], [64, 48, 5], [33, 64, 4.4], [67, 64, 4.4], [43, 72, 3.4], [57, 72, 3.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a3230"/>`).join('') +
        '<circle cx="45" cy="28" r="3.4" fill="#fff"/><circle cx="55" cy="28" r="3.4" fill="#fff"/><circle cx="45" cy="28" r="1.6" fill="#222"/><circle cx="55" cy="28" r="1.6" fill="#222"/>' + shine(36, 40, 4, 2.4, -30),
      () => shade(34, 86) + p('M10 82 C16 74 26 78 40 78 L68 78 C74 70 70 52 78 46 C90 40 94 58 88 72 C84 82 78 84 70 84 L14 84Z', V('#f1d3a0', '#cfa06a')) +
        line('M80 47 L76 32 M86 48 L89 33', '#cfa06a', 3) + '<circle cx="76" cy="31" r="3.4" fill="#4b3a2f"/><circle cx="89" cy="32" r="3.4" fill="#4b3a2f"/>' +
        `<circle cx="42" cy="52" r="27" fill="${R('#f4b98e', '#b8674a')}"/>` + line('M42 54 C46 50 50 56 45 60 C37 65 29 57 32 49 C36 38 53 38 58 50 C61 62 51 72 41 72', '#8d4931', 3.6, 'opacity=".7"') +
        line('M81 62 C83 65 86 65 88 62', '#4b3a2f', 2) + shine(31, 36, 6, 3.4, -36),
      () => shade(20, 90) + [1, -1].map(m => `<g transform="translate(50 50) scale(${m} 1)">` + p('M2 -4 C10 -38 42 -38 40 -12 C39 2 18 6 2 2Z', R('#ffc66b', '#ee7b3c')) +
        p('M2 2 C18 2 34 12 28 27 C20 38 4 24 2 6Z', R('#ffd98b', '#f29a45')) + '<circle cx="28" cy="-17" r="6" fill="#fff3d0"/><circle cx="19" cy="17" r="4.4" fill="#fff3d0"/>' +
        line('M6 -5 L20 -14 M6 6 L14 14', '#a84f22', 1.8, 'opacity=".5"') + '</g>').join('') + el(50, 52, 4.6, 22, '#5a4036') +
        line('M49 31 C46 20 41 17 37 18 M51 31 C54 20 59 17 63 18', '#5a4036', 2.4),
      () => shade(24, 88) + at(50, 34, -28, 1, el(-6, -8, 12, 21, '#dff2fb', 'opacity=".9" stroke="#a9cfe0" stroke-width="1.6"')) + at(66, 36, 24, 1, el(0, -8, 11, 19, '#dff2fb', 'opacity=".9" stroke="#a9cfe0" stroke-width="1.6"')) +
        el(50, 58, 31, 23, R('#ffe07a', '#efad28')) + p('M40 36.5 C34 48 34 68 40 79.7 C45 81 49 81 51 81 C45 68 45 48 51 35 C47 35 43 35.5 40 36.500Z', '#4b3a2f') + p('M61 37 C56 50 56 68 61 79 C65 77 69 74 72 72 C68 62 68 52 72 44 C69 40 65 38 61 37Z', '#4b3a2f') +
        '<circle cx="27" cy="54" r="3.4" fill="#2f2520"/><circle cx="26" cy="53" r="1.1" fill="#fff"/>' + line('M24 63 C27 66 30 66 32 63', '#8a5a1c', 2) + line('M27 41 C23 32 18 30 14 32 M33 38 C31 29 28 26 24 26', '#4b3a2f', 2.4) + el(33, 61, 4, 2.4, '#f58a6a', 'opacity=".6"'),
      () => shade(24, 91) + line('M44 78 L42 89 M56 78 L58 89', '#7a5638', 3.4) + p('M70 54 L94 66 L88 74 L64 70Z', '#7d5f49') + el(50, 52, 29, 30, R('#b08a6a', '#7d5f49')) +
        p('M27 44 C28 26 60 24 65 44 C68 62 58 72 46 72 C34 72 27 60 27 44Z', R('#ff9a62', '#dc5a2c')) + el(46, 74, 15, 8, '#f6ead9') + p('M62 46 C78 46 84 60 74 70 C64 70 58 58 62 46Z', '#6b503d') +
        p('M28 41 L14 46 L28 50Z', '#e8b04a') + '<circle cx="39" cy="38" r="4" fill="#2a211c"/><circle cx="37.7" cy="36.6" r="1.4" fill="#fff"/>',
      () => shade(34, 88) + p('M16 74 C10 46 32 22 56 24 C82 26 94 52 88 80 C60 88 34 86 16 74Z', V('#a07a58', '#6d4c35')) +
        line([[30, 44], [42, 34], [56, 31], [70, 36], [40, 50], [54, 45], [68, 49], [80, 52], [50, 60], [64, 62], [78, 66], [60, 75], [74, 78]].map(([x, y]) => `M${x} ${y} l7 -9`).join(' '), '#e3c49c', 2.6) +
        p('M8 74 C14 56 30 52 40 62 C46 72 42 84 32 85 C22 86 14 82 8 74Z', V('#f6dfbc', '#e0b98c')) + '<circle cx="9" cy="73" r="4" fill="#3a2a22"/><circle cx="26" cy="67" r="3.2" fill="#2a211c"/><circle cx="25" cy="66" r="1" fill="#fff"/>' +
        el(40, 58, 6, 6, '#e0b98c') + el(28, 76, 4, 2.4, '#f28f7a', 'opacity=".55"') + line('M13 78 C17 81 20 80 22 78', '#7a5638', 1.8) + el(38, 87, 6, 3, '#e0b98c') + el(74, 86, 6, 3, '#e0b98c')
    ],
    veg: [
      () => shade(28, 82) + at(50, 52, -24, 1, p('M-38 0 C-24 -20 24 -20 38 0 C24 20 -24 20 -38 0Z', V('#a8d873', '#5da552')) + p('M-31 1 C-18 -10 18 -10 31 1 C18 12 -18 12 -31 1Z', '#3f8a48') +
        [-19, -6.5, 6.5, 19].map((x, i) => `<circle cx="${x}" cy="1" r="${i % 3 ? 7.5 : 6.2}" fill="${R('#d6f29a', '#7cbf4f')}"/>`).join('') + line('M38 0 C44 -2 46 -8 44 -12', '#4f9a4a', 3.4)),
      () => shade(22, 90) + leaf(50, 40, 32, 10, -125, DEEP()) + leaf(50, 40, 32, 10, -55, DEEP()) + leaf(50, 42, 35, 10, -90) + line('M50 78 C50 84 52 88 56 91', '#f3dbe2', 3) +
        p('M50 38 C74 36 76 66 50 81 C24 66 26 36 50 38Z', R('#ff93ad', '#d1285c')) + p('M35 68 C44 72 56 72 65 68 C61 74 56 78 50 81 C44 78 39 74 35 68Z', '#ffeaf0') + shine(39, 50, 3, 6, 22),
      () => shade(20, 91) + carrot(50, 50, 1.22, 12),
      () => shade(24, 90) + p('M50 90 C22 74 18 40 36 34 C44 32 56 32 64 34 C82 40 78 74 50 90Z', R('#ff7f74', '#d4263a')) +
        [[37, 48], [50, 45], [63, 48], [32, 59], [44, 59], [56, 59], [68, 59], [40, 70], [50, 72], [60, 70], [50, 82]].map(([x, y]) => el(x, y, 1.6, 2.4, '#ffe08a')).join('') +
        leaf(50, 32, 24, 8, -190) + leaf(50, 32, 24, 8, 10) + leaf(50, 32, 20, 7, 48) + leaf(50, 32, 20, 7, 132) + line('M50 32 C50 24 53 18 58 15', '#4f9a4a', 4) + shine(31, 47, 2.4, 6, 14),
      () => shade(28, 86) + tomato(50, 56, 1.25),
      () => shade(34, 86) + pumpkin(50, 58, 1.22),
      () => shade(36, 91) + leaf(28, 46, 24, 9, -100) + carrot(30, 42, .72, -22) + pumpkin(56, 38, .72) + tomato(76, 46, .52) + leaf(44, 52, 22, 8, -80, DEEP()) +
        p('M12 52 L88 52 L84 88 L16 88Z', WOOD()) + line('M14 64 L86 64 M15 76 L85 76', '#8f5c2d', 2.4) + '<rect x="17" y="50" width="8" height="40" rx="2" fill="#b9793f"/><rect x="75" y="50" width="8" height="40" rx="2" fill="#b9793f"/>' +
        '<rect x="9" y="48" width="82" height="8" rx="3" fill="#e2b077"/>'
    ]
  };

  const SOURCES = {
    flower: () => shade(28, 92) + p('M22 26 C28 22 72 22 78 26 C84 48 84 70 78 88 Q50 95 22 88 C16 70 16 48 22 26Z', V('#f7e6c2', '#d6b07a')) +
      p('M20 32 L24 14 Q50 8 76 14 L80 32 Q50 40 20 32Z', V('#ecd2a0', '#c99c62')) + line('M24 31 Q50 38 76 31', '#a8713c', 2.4, 'stroke-dasharray="4 4"') +
      `<circle cx="50" cy="62" r="20" fill="#fffaf0"/>` + daisy(50, 62, .72, 0) + shine(27, 58, 2.4, 14, 3),
    shed: () => shade(34, 93) + `<rect x="20" y="40" width="60" height="50" rx="3" fill="${V('#8cc3c9', '#5b9aa6')}"/>` + line('M32 41 L32 89 M44 41 L44 89 M56 41 L56 89 M68 41 L68 89', '#3f7f8c', 1.6, 'opacity=".5"') +
      p('M12 44 L50 12 L88 44 L82 48 L50 22 L18 48Z', V('#c9695a', '#a34a43')) + p('M22 44 L50 21 L78 44Z', '#79b3bb') + `<rect x="39" y="52" width="22" height="38" rx="2" fill="${WOOD()}"/>` +
      '<circle cx="56" cy="72" r="2.2" fill="#6b4429"/>' + '<circle cx="50" cy="36" r="6" fill="#ffeeb8" stroke="#fff" stroke-width="2"/>' + leaf(20, 90, 16, 5, -70) + leaf(24, 91, 14, 5, -30) + daisy(77, 85, .4, 0),
    wild: () => shade(26, 93) + `<rect x="46" y="52" width="8" height="40" fill="${WOOD()}"/>` + line('M36 92 L50 78 L64 92', '#a8713c', 5) + `<rect x="18" y="50" width="64" height="8" rx="3" fill="${WOOD()}"/>` +
      '<rect x="26" y="28" width="5" height="24" fill="#a8713c"/><rect x="69" y="28" width="5" height="24" fill="#a8713c"/>' + p('M14 32 L50 8 L86 32Z', V('#8fbf6a', '#558a4a')) + line('M24 27 L76 27 M36 19 L64 19', '#3f7040', 1.8, 'opacity=".5"') +
      el(42, 50, 11, 4, '#e9c46a') + at(60, 42, 0, .28, el(0, 0, 29, 27, '#7fb2d9') + '<circle cx="22" cy="-22" r="17" fill="#5b94c4"/><circle cx="27" cy="-24" r="4" fill="#222"/>' + p('M36 -24 L50 -18 L36 -14Z', '#e8b04a') + p('M-24 0 L-52 -12 L-46 6Z', '#5b94c4')),
    veg: () => shade(36, 91) + p('M14 48 L30 26 L70 26 L86 48Z', '#d6f0f4', 'opacity=".95" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"') + line('M50 26 L50 48 M22 37 L78 37', '#ffffff', 3) +
      leaf(34, 50, 15, 6, -90) + leaf(34, 50, 14, 5, -50) + leaf(62, 50, 16, 6, -100, DEEP()) + leaf(62, 50, 14, 5, -55, DEEP()) +
      `<rect x="12" y="48" width="76" height="40" rx="4" fill="${WOOD()}"/>` + line('M14 61 L86 61 M14 75 L86 75', '#8f5c2d', 2.2, 'opacity=".7"') + at(50, 68, 0, .42, `<circle r="26" fill="#fff6e4"/>` + carrot(0, 2, .7, 14)) + shine(30, 34, 8, 2, -30)
  };

  const eyes = (l, r, y, k) => [l, r].map(x => `<circle cx="${x}" cy="${y}" r="${k || 4}" fill="#2a211c"/><circle cx="${x - 1.3}" cy="${y - 1.4}" r="${(k || 4) * .34}" fill="#fff"/>`).join('');
  const smile = (y, col) => line(`M44 ${y} C46 ${y + 5} 50 ${y + 4} 50 ${y} C50 ${y + 4} 54 ${y + 5} 56 ${y}`, col || '#5a4036', 2.2);
  const blush = y => el(28, y, 5, 3, '#f28f7a', 'opacity=".5"') + el(72, y, 5, 3, '#f28f7a', 'opacity=".5"');
  const scarf = (a, b) => p('M22 84 C36 94 64 94 78 84 L84 100 L16 100Z', V(a, b));

  const PEOPLE = {
    clover: () => scarf('#f7a8bd', '#e06f92') + el(37, 24, 9, 25, V('#f7ead9', '#dcc0a0'), 'transform="rotate(-8 37 24)"') + el(63, 24, 9, 25, V('#f7ead9', '#dcc0a0'), 'transform="rotate(8 63 24)"') +
      el(37, 26, 4.4, 18, '#f4b3b0', 'transform="rotate(-8 37 26)"') + el(63, 26, 4.4, 18, '#f4b3b0', 'transform="rotate(8 63 26)"') + el(50, 62, 30, 26, R('#fff6ea', '#e2c8a9')) + eyes(38, 62, 58) + blush(68) + p('M46 66 L54 66 L50 71Z', '#e4788a') + smile(72) + daisy(71, 40, .5, 0),
    barley: () => scarf('#86c08a', '#4c8f62') + `<circle cx="25" cy="34" r="10" fill="#4a4442"/><circle cx="75" cy="34" r="10" fill="#4a4442"/><circle cx="25" cy="35" r="5" fill="#e8dcd0"/><circle cx="75" cy="35" r="5" fill="#e8dcd0"/>` +
      el(50, 58, 32, 30, R('#ffffff', '#e4e0da')) + p('M30 34 C36 30 42 30 43 34 C44 50 42 66 34 78 C22 72 17 62 18 54 C20 46 24 38 30 34Z', '#4a4442') + p('M70 34 C64 30 58 30 57 34 C56 50 58 66 66 78 C78 72 83 62 82 54 C80 46 76 38 70 34Z', '#4a4442') +
      '<circle cx="35" cy="56" r="4.4" fill="#fff"/><circle cx="65" cy="56" r="4.4" fill="#fff"/><circle cx="35.5" cy="56.5" r="2.8" fill="#1d1715"/><circle cx="64.5" cy="56.5" r="2.8" fill="#1d1715"/>' + el(50, 70, 7, 5, '#2a211c') + shine(48, 68, 2, 1.2) + smile(77),
    russet: () => scarf('#7fb2d9', '#4a7fae') + p('M20 46 L20 12 L44 32Z', '#d9682e') + p('M80 46 L80 12 L56 32Z', '#d9682e') + p('M25 36 L25 21 L36 31Z', '#5a3426') + p('M75 36 L75 21 L64 31Z', '#5a3426') +
      p('M18 46 C24 28 76 28 82 46 C84 62 64 80 50 88 C36 80 16 62 18 46Z', R('#ffa863', '#de6a2c')) + p('M18 54 C30 52 42 60 50 74 C58 60 70 52 82 54 C80 68 62 82 50 88 C38 82 20 68 18 54Z', '#fff4e6') + eyes(36, 64, 52) + el(50, 76, 5.5, 4.2, '#2a211c') + shine(48.5, 74.5, 1.6, 1),
    pip: () => scarf('#ffd772', '#eba93a') + `<circle cx="25" cy="34" r="17" fill="#b7a497"/><circle cx="75" cy="34" r="17" fill="#b7a497"/><circle cx="25" cy="35" r="11" fill="#f4bdb5"/><circle cx="75" cy="35" r="11" fill="#f4bdb5"/>` +
      p('M22 54 C24 34 76 34 78 54 C78 72 62 86 50 86 C38 86 22 72 22 54Z', R('#dccbbd', '#a8958a')) + eyes(39, 61, 58, 4.4) + blush(68) + el(50, 72, 4.4, 3.4, '#e4788a') + smile(76) + line('M36 72 L20 69 M36 75 L21 78 M64 72 L80 69 M64 75 L79 78', '#8a786d', 1.4),
    juniper: () => scarf('#b99ae0', '#7e60b0') + p('M22 40 L18 14 L42 26Z', '#8d6e54') + p('M78 40 L82 14 L58 26Z', '#8d6e54') + el(50, 56, 34, 33, R('#c2a182', '#8d6e54')) + `<circle cx="36" cy="52" r="15" fill="#fbf0dc"/><circle cx="64" cy="52" r="15" fill="#fbf0dc"/>` +
      '<circle cx="37" cy="53" r="8" fill="#f0b43c"/><circle cx="63" cy="53" r="8" fill="#f0b43c"/>' + eyes(37, 63, 53, 5) + p('M44 62 L56 62 L50 74Z', '#e09a3a') + line('M36 80 l4 4 l4 -4 M56 80 l4 4 l4 -4 M46 84 l4 4 l4 -4', '#f3dfc2', 2)
  };

  const svg = inner => `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  const cache = {};
  const memo = (key, make) => cache[key] || (cache[key] = svg(make()));
  window.Art = {
    item: (c, l) => memo(c + l, ITEMS[c][l - 1]),
    source: c => memo('src' + c, SOURCES[c]),
    person: w => memo('who' + w, PEOPLE[w]),
    sun: svg(Array.from({ length: 10 }, (_, i) => `<rect x="46" y="3" width="8" height="20" rx="4" fill="#f6b73c" transform="rotate(${i * 36} 50 50)"/>`).join('') + '<circle cx="50" cy="50" r="25" fill="#ffd35c"/><circle cx="43" cy="42" r="8" fill="#fff" opacity=".5"/>'),
    // Draw everything once so all colour blends exist, then put them on the page. Call after Scene.install,
    // and again whenever the scene changes.
    install() {
      Object.keys(ITEMS).forEach(c => ITEMS[c].forEach((_, i) => this.item(c, i + 1)));
      Object.keys(SOURCES).forEach(c => this.source(c));
      Object.keys(PEOPLE).forEach(w => this.person(w));
      const old = document.getElementById('blends');
      if (old) old.remove();
      const holder = document.createElement('div');
      holder.innerHTML = `<svg id="blends" style="position:absolute;width:0;height:0;pointer-events:none" aria-hidden="true"><defs>${Object.values(defs).map(d => d.svg).join('')}</defs></svg>`;
      document.body.prepend(holder.firstChild);
    },
    // Other corners add their own pictures here, before install().
    add(more) { Object.assign(ITEMS, more.items); Object.assign(SOURCES, more.sources); Object.assign(PEOPLE, more.people); },
    kit: { R, V, H, at, el, p, line, leaf, daisy, tulip, rose, shine, shade, eyes, smile, blush, scarf, wood: WOOD, metal: METAL }
  };
})();
