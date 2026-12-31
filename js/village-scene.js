/* Merge Garden: the picture of the snowy village corner (800 x 480), before and after each job. */
(function () {
  'use strict';
  const { R, V, H, at, el, p, line, flake, holly, pine } = window.Art.kit, { scatter, rect } = window.Scene.kit;
  const dot = (x, y, r, f, more) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more || ''}/>`;
  const shadow = (x, y, w, h) => el(x, y, w, h || 6, '#4a6a96', 'opacity=".22"');
  const heap = (x, y, k, m) => at(x, y, 0, k, `<g transform="scale(${m || 1} 1)">` + shadow(4, 2, 68, 8) + p('M-66 4 C-60 -24 -40 -20 -30 -38 C-16 -60 14 -56 24 -34 C34 -26 58 -26 66 4 Q0 14 -66 4Z', V('#ffffff', '#bfd3e8')) + line('M-34 -8 q12 -8 24 0 M12 -18 q12 -8 22 2', '#a9c2dc', 2.4, 'opacity=".8"') + '</g>');
  const bigPine = (x, y, k) => at(x, y, 0, k, pine(0, 0, 1));

  const under = () => rect(0, 0, 800, 290, V('#a9c8ec', '#fbe6e4')) + dot(650, 92, 62, '#fff3dc', 'opacity=".6"') + dot(650, 92, 28, '#ffe6b0') +
    `<g class="cloud c1">${el(180, 52, 46, 13, '#fff', 'opacity=".8"') + el(160, 44, 24, 14, '#fff', 'opacity=".8"') + el(198, 40, 28, 17, '#fff', 'opacity=".8"')}</g>` +
    // mountains
    p('M0 214 L86 108 L142 168 L224 84 L320 190 L392 128 L470 200 L560 104 L636 178 L708 118 L800 206 L800 270 L0 270Z', V('#b9cbe6', '#d9e4f2')) +
    p('M86 108 L112 136 L98 134 L88 146 L76 132 L62 138Z M224 84 L256 120 L238 116 L226 132 L212 114 L194 118Z M392 128 L414 148 L400 146 L390 156 L380 142Z M560 104 L588 134 L572 130 L560 146 L546 126 L536 132Z M708 118 L734 142 L718 140 L708 152 L696 136 L688 140Z', '#ffffff') +
    // a little church on the hill
    p('M0 236 C120 196 240 214 360 226 C500 238 640 196 800 220 L800 290 L0 290Z', V('#edf4fb', '#d3e2f0')) + at(470, 222, 0, .8, rect(-10, -48, 20, 52, H('#d9d3cc', '#aaa49e'), 1) + p('M-13 -47 L0 -84 L13 -47Z', '#7486ac') + p('M10 4 L10 -20 L32 -34 L54 -20 L54 4Z', '#cbc4bc') + p('M6 -18 L32 -38 L58 -18 L52 -16 L32 -31 L12 -16Z', '#ffffff') + rect(-4, -38, 8, 12, '#ffe3a0', 4) + rect(28, -14, 8, 12, '#ffe3a0', 4)) +
    [[16, 246, .7], [44, 240, .55], [112, 234, .5], [196, 232, .5], [214, 236, .62], [318, 240, .62], [340, 238, .5], [496, 240, .5], [628, 230, .56], [704, 232, .5], [786, 242, .72]].map(([x, y, k]) => bigPine(x, y, k)).join('') +
    p('M0 264 C160 246 280 262 400 258 C540 252 680 266 800 254 L800 480 L0 480Z', V('#f7fbff', '#cfdfef')) +
    p('M0 340 C120 318 220 336 300 330 L300 344 C200 352 120 336 0 360Z M480 352 C600 330 700 346 800 332 L800 346 C700 362 600 346 480 366Z M0 430 C100 414 200 426 280 420 L276 434 C180 442 90 430 0 448Z', '#bcd1e6', 'opacity=".5"') +
    scatter(34, 27, (r, a) => at(a * 800, 285 + r() * 185, 0, .06 + r() * .05, flake(0, 0, 1, '#a9c4e2', 8)));

  const LANE = 'M384 266 L420 266 C432 318 420 384 444 480 L284 480 C330 400 372 330 384 266Z';

  const pane = (x, y, w, h, ok) => rect(x, y, w, h, ok ? '#ffe39a' : '#5d6b84', 2) + line(`M${x + w / 2} ${y} l0 ${h} M${x} ${y + h / 2} l${w} 0`, ok ? '#ffffff' : '#8d99ae', 2) + (ok ? '' : line(`M${x - 1} ${y + 2} l${w + 2} ${h - 4}`, '#a39a8d', 3)) + rect(x - 3, y + h, w + 6, 4, '#ffffff', 2);
  const wreath = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3f8a50" stroke-width="${r * .6}"/>` + [0, 72, 144, 216, 288].map(a => dot(x + Math.cos(a / 57.3) * r, y + Math.sin(a / 57.3) * r, r * .22, '#e4506a')).join('') + p(`M${x} ${y + r} l${-r * .7} ${r * .7} l${r * .4} 0Z M${x} ${y + r} l${r * .7} ${r * .7} l${-r * .4} 0Z`, '#cf3f58');
  const smoke = (x, y) => `<g class="steam">${line(`M${x} ${y} q-7 -8 0 -16 q7 -8 0 -16`, '#ffffff', 5, 'opacity=".75"')}</g>`;
  // A cottage, 72 wide, standing on y = 0.
  const cottage = (x, y, k, a, b, door, ok, smoky) => at(x, y, 0, k, shadow(0, 3, 46, 6) + rect(16, -104, 12, 30, ok ? '#b8715a' : '#8c8791', 1) + rect(13, -108, 18, 7, '#ffffff', 3) + (ok && smoky ? smoke(22, -112) : '') + p('M-36 0 L-36 -54 L0 -94 L36 -54 L36 0Z', ok ? V(a, b) : V('#aeb2bf', '#8a8f9f')) +
    p('M-48 -46 C-46 -56 -4 -104 0 -104 C4 -104 46 -56 48 -46 C44 -38 38 -44 34 -48 L0 -86 L-34 -48 C-38 -44 -44 -38 -48 -46Z', V('#ffffff', '#d9e6f3')) + (ok ? '' : p('M-46 -48 l4 18 l5 -16Z M-34 -52 l3 14 l5 -18Z M42 -44 l-3 20 l-6 -20Z M30 -52 l-3 15 l-5 -19Z', '#cfe4f6')) +
    pane(-28, -44, 16, 18, ok) + pane(12, -44, 16, 18, ok) + dot(0, -66, 6.500, ok ? '#ffe39a' : '#5d6b84', 'stroke="#ffffff" stroke-width="2.500"') + p('M-9 0 L-9 -24 a9 9 0 0 1 18 0 L9 0Z', ok ? door : '#6b6f7e') + (ok ? wreath(0, -20, 4.500) : line('M-10 -18 L10 -6', '#a39a8d', 4)) + (ok ? '' : p('M-40 4 C-34 -16 -14 -12 -8 -6 C6 -14 28 -16 40 4Z', '#f3f8fd')));
  const COTTAGES = [[54, 304, .98, '#ff9f98', '#d9545e', '#3f63a4'], [142, 298, .92, '#9cc4f0', '#5584c4', '#cf4560'], [664, 298, .92, '#ffe08a', '#e6a83e', '#3f8a6c'], [750, 304, .98, '#a6dcbc', '#5aa67c', '#cf4560']];

  // The two shops, 104 wide.
  const shop = (x, y, ok, c) => at(x, y, 0, 1, shadow(0, 3, 62, 7) + rect(28, -122, 14, 34, ok ? '#b8715a' : '#8c8791', 1) + rect(25, -126, 20, 7, '#ffffff', 3) + (ok ? smoke(35, -130) : '') + rect(-50, -82, 100, 82, ok ? V(c.a, c.b) : V('#a7abb8', '#838899'), 2) + p('M-60 -78 L-40 -112 L40 -112 L60 -78Z', ok ? c.roof : '#7f8595') +
    p('M-64 -78 C-60 -92 -48 -118 -38 -120 L38 -120 C48 -118 60 -92 64 -78 C56 -70 50 -82 42 -80 C34 -78 28 -96 16 -94 C4 -92 0 -84 -10 -88 C-22 -96 -30 -78 -42 -80 C-50 -82 -58 -70 -64 -78Z', V('#ffffff', '#d9e6f3')) +
    pane(-34, -72, 15, 14, ok) + pane(19, -72, 15, 14, ok) + (ok
      ? rect(-42, -36, 48, 30, '#fff0c4', 2) + c.goods + `<rect x="-42" y="-36" width="48" height="30" rx="2" fill="none" stroke="#ffffff" stroke-width="3"/>` + rect(-46, -6, 56, 5, '#a8713c', 2) + p('M16 0 L16 -34 L38 -34 L38 0Z', c.door) + rect(20, -30, 14, 15, '#ffe39a', 2) + dot(35, -12, 1.700, '#ffd45e') +
        [0, 1, 2, 3, 4, 5].map(i => p(`M${-51 + i * 17} -52 L${-34 + i * 17} -52 L${-34 + i * 17} -42 a8.500 7 0 0 1 -17 0Z`, i % 2 ? '#ffffff' : c.awn)).join('') + rect(-53, -56, 106, 6, c.awn, 3) + c.sign
      : rect(-42, -36, 48, 30, '#5d6b84', 2) + line('M-42 -34 L6 -10 M-42 -10 L6 -32', '#a39a8d', 6) + p('M16 0 L16 -34 L38 -34 L38 0Z', '#6b6f7e') + line('M14 -22 L40 -14', '#a39a8d', 5) + p('M-54 -56 L50 -50 L52 -42 L-50 -48Z', '#8f94a3') + p('M-56 5 C-46 -18 -26 -12 -14 -16 C6 -22 14 -8 26 -12 C42 -16 54 -6 58 5Z', '#f3f8fd')));
  const board = (c, pic) => at(0, -95, 0, 1, rect(-24, -12, 48, 23, c, 6) + `<rect x="-24" y="-12" width="48" height="23" rx="6" fill="none" stroke="#fffaf0" stroke-width="2.400"/>` + pic);
  const BAKERY = { a: '#fff3dc', b: '#f0cf9c', roof: '#c9695a', awn: '#e4687a', door: '#a8713c',
    goods: rect(-42, -18, 48, 3, '#c98d50') + [-34, -22, -10].map((x, i) => el(x, -21, 6, 4, ['#d99650', '#c9803f', '#e9b060'][i])).join('') + [-32, -18, -4].map((x, i) => rect(x - 4, -14, 9, 7, ['#f28fa4', '#fffaf0', '#8a5636'][i], 2) + dot(x, -15, 2, '#e4506a')).join(''),
    sign: board('#a8713c', el(0, 0, 14, 6.500, '#f0c27a') + line('M-7 -3 l3 6 M-1 -4 l3 7 M5 -4 l3 6', '#b9793f', 2)) };
  const TOYS = { a: '#cfe0fa', b: '#8fa8e0', roof: '#5b6cb4', awn: '#4f78c4', door: '#cf4560',
    goods: rect(-42, -18, 48, 3, '#c98d50') + dot(-32, -23, 5, '#b9793f') + dot(-36, -28, 2.200, '#b9793f') + dot(-28, -28, 2.200, '#b9793f') + rect(-22, -27, 9, 9, '#e4687a', 1.500) + dot(-4, -23, 5, '#ffd45e') + p('M-36 -8 L-30 -14 L-20 -14 L-14 -8Z', '#5fae8c') + rect(-8, -14, 10, 6, '#8fb4e0', 1),
    sign: board('#cf4560', at(0, 0, 0, .28, '<path d="M0 -30 L8 -9 L29 -9 L13 6 L19 27 L0 15 L-19 27 L-13 6 L-29 -9 L-8 -9Z" fill="#ffe08a" stroke="#ffe08a" stroke-width="8" stroke-linejoin="round"/>') + dot(-15, 0, 2.600, '#fff') + dot(15, 0, 2.600, '#fff')) };

  const lamp = (x, y, ok) => at(x, y, ok ? 0 : 7, 1, shadow(0, 1, 14, 4) + rect(-3, -78, 6, 78, ok ? '#3f4c6e' : '#8a8f9f', 2) + rect(-7, -8, 14, 8, ok ? '#3f4c6e' : '#8a8f9f', 2) + p('M-9 -80 L-12 -102 L12 -102 L9 -80Z', ok ? '#ffe39a' : '#77809a') + line('M-9 -80 L-12 -102 L12 -102 L9 -80Z', ok ? '#3f4c6e' : '#8a8f9f', 2.600) + p('M-15 -101 L0 -114 L15 -101Z', '#ffffff') + (ok ? at(0, -70, 0, .42, holly(0, 0, 1, 0)) + p('M-1 -66 l-7 13 l5 -1Z M1 -66 l7 13 l-5 -1Z', '#e4506a') : line('M-8 -98 L6 -84', '#c3cad8', 2)));
  const LAMPS = [[330, 338], [470, 338], [194, 328], [618, 328]];

  const tree = ok => at(402, 268, 0, 1, shadow(0, 2, 64, 8) + rect(-9, -16, 18, 18, '#7d5436', 2) + [[-10, 62, 44], [-40, 52, 42], [-70, 41, 38], [-97, 29, 34]].map(([v, w, h]) => p(`M0 ${v - h} L${w} ${v} Q${w * .5} ${v + 9} 0 ${v + 7} Q${-w * .5} ${v + 9} ${-w} ${v}Z`, ok ? V('#4f9a72', '#226048') : V('#8ea69f', '#627d78'))).join('') + (ok
    ? line('M-46 -20 Q-6 -2 52 -22 M-38 -50 Q-4 -34 43 -52 M-28 -79 Q0 -66 32 -81 M-17 -106 Q0 -98 19 -107', '#ffe08a', 3) + [[-50, -12, 0], [-24, -8, 1], [6, -10, 2], [34, -8, 3], [52, -14, 0], [-38, -41, 2], [-12, -36, 3], [16, -38, 0], [40, -42, 1], [-26, -70, 1], [2, -66, 0], [27, -71, 2], [-14, -98, 3], [12, -97, 1]].map(([x, y, i]) => dot(x, y, 5.200, ['#e4506a', '#ffd45e', '#6fa0dc', '#ffffff'][i]) + dot(x - 1.500, y - 1.700, 1.400, '#fff', 'opacity=".8"')).join('') + at(0, -136, 5, .5, '<path d="M0 -30 L8 -9 L29 -9 L13 6 L19 27 L0 15 L-19 27 L-13 6 L-29 -9 L-8 -9Z" fill="#ffd45e" stroke="#ffd45e" stroke-width="9" stroke-linejoin="round"/>') + [[-40, -2, '#e4687a', '#fff'], [-22, 3, '#6fa0dc', '#ffe08a'], [24, 3, '#ffd98b', '#cf4560'], [42, -2, '#8ccaa8', '#fff']].map(([x, y, c, d]) => rect(x - 9, y - 13, 18, 15, c, 2) + rect(x - 2, y - 13, 4, 15, d) + line(`M${x} ${y - 13} q-7 -7 -6 0 M${x} ${y - 13} q7 -7 6 0`, d, 2.200)).join('')
    : p('M0 -134 L20 -106 Q8 -112 0 -104 Q-10 -112 -20 -106Z M-34 -74 Q-14 -92 4 -76 Q-14 -66 -34 -74Z M-10 -48 Q14 -62 38 -46 Q14 -36 -10 -48Z M-54 -14 Q-32 -32 -8 -16 Q-32 -6 -54 -14Z M12 -14 Q32 -28 54 -12 Q32 -4 12 -14Z', '#ffffff')));

  const stall = (x, y, k, c, goods) => at(x, y, 0, k, shadow(0, 2, 54, 7) + rect(-44, -72, 5, 72, '#a8713c') + rect(39, -72, 5, 72, '#a8713c') + rect(-39, -52, 78, 28, '#7d5a41') + goods + rect(-48, -28, 96, 28, V('#d9a56a', '#a06c38'), 3) + line('M-48 -16 L48 -16 M-24 -28 L-24 0 M0 -28 L0 0 M24 -28 L24 0', '#85542a', 1.600, 'opacity=".5"') + rect(-51, -32, 102, 6, '#e9c08a', 3) +
    [0, 1, 2, 3, 4, 5].map(i => p(`M${-54 + i * 18} -76 L${-36 + i * 18} -76 L${-36 + i * 18} -62 a9 8 0 0 1 -18 0Z`, i % 2 ? '#ffffff' : c)).join('') + p('M-58 -74 C-56 -88 -30 -92 -10 -90 C14 -94 52 -92 58 -74 C40 -70 20 -78 0 -74 C-22 -70 -40 -78 -58 -74Z', V('#ffffff', '#d9e6f3')) + holly(0, -20, .34, 0));

  const pond = ok => ok
    ? el(672, 408, 116, 39, '#ffffff') + el(672, 409, 104, 32, V('#cfeaf8', '#86bce0')) + line('M606 402 C640 388 660 420 700 404 C724 394 742 404 748 412 M630 424 C650 414 676 430 696 424', '#ffffff', 2.200, 'opacity=".9"') + el(640, 394, 24, 3, '#fff', 'opacity=".6"') +
      // a small penguin, skating
      `<g class="skater">${at(694, 408, 8, .56, el(0, 3, 22, 4, '#4a6a96', 'opacity=".25"') + p('M-20 -34 L-36 -18 L-16 -20Z M20 -34 L38 -40 L18 -20Z', '#2f3858') + el(0, -28, 21, 28, V('#56618a', '#2f3858')) + el(-2, -24, 14, 22, '#ffffff') + dot(-1, -52, 15, '#434d74') + el(-4, -50, 10, 9, '#ffffff') + dot(-8, -52, 2.300, '#222') + dot(1, -52, 2.300, '#222') + p('M-8 -47 L1 -47 L-4 -42Z', '#ee8a2c') + p('M-16 -42 Q0 -32 15 -42 L15 -35 Q0 -26 -16 -35Z', '#ffd45e') + p('M12 -38 L30 -30 L26 -22 L10 -30Z', '#eba93a') + p('M-15 -58 C-12 -76 12 -76 14 -58Z', '#5fae8c') + dot(0, -73, 4, '#fff') + line('M-14 1 L0 1 M4 1 L18 1', '#8fa3b4', 3))}</g>` +
      [[566, 420], [588, 436], [776, 392], [752, 440], [600, 382]].map(([x, y], i) => el(x, y, 17, 8, i % 2 ? '#e4eef8' : '#ffffff')).join('')
    : el(672, 408, 112, 37, '#b9c9dc') + heap(618, 414, .62) + heap(706, 422, .74, -1) + heap(680, 396, .5) + line('M742 414 L752 386 M760 418 L764 392 M584 402 L578 380', '#8f8a78', 3) + el(752, 384, 3, 8, '#8a7358') + el(764, 390, 3, 8, '#8a7358') + el(578, 378, 3, 8, '#8a7358');

  const snowman = at(236, 442, 0, 1.050, shadow(0, 2, 36, 7) + dot(0, -24, 27, R('#ffffff', '#b9d0e6')) + dot(0, -62, 19, R('#ffffff', '#c3d7ea')) + dot(0, -92, 14, R('#ffffff', '#c9dbec')) + line('M-17 -66 L-42 -84 M-34 -78 L-36 -90 M17 -66 L42 -80 M34 -76 L42 -70', '#7d5a3c', 3.400) + p('M-14 -83 Q0 -74 14 -83 L16 -76 Q0 -66 -16 -76Z', '#e4506a') + p('M6 -77 L15 -78 L18 -58 L9 -57Z', '#cf3f58') + rect(-17, -106, 34, 5, '#3f4456', 2) + rect(-11, -124, 22, 20, V('#59607a', '#3a3f52'), 2) + rect(-11, -110, 22, 5, '#e4506a') + dot(-5, -95, 2.200, '#2a2f3e') + dot(5, -95, 2.200, '#2a2f3e') + p('M0 -92 L15 -89 L0 -87Z', '#f0902f') + line('M-5 -85 Q0 -82 5 -85', '#2a2f3e', 1.800) + dot(0, -62, 2.500, '#3f4456') + dot(0, -53, 2.500, '#3f4456') + dot(0, -28, 2.800, '#3f4456'));

  const sleigh = ok => at(486, 446, 0, 1, shadow(0, 8, 66, 7) + line('M-58 4 L46 4 C64 4 66 -14 54 -16', ok ? '#ffd45e' : '#8f8a86', 5) + line('M-36 2 L-34 -12 M22 2 L20 -12', ok ? '#ffd45e' : '#8f8a86', 4) + p('M-56 -58 C-44 -60 -42 -40 -30 -34 C-12 -28 12 -30 22 -38 C34 -48 50 -46 52 -34 C54 -18 40 -10 24 -10 L-34 -10 C-54 -12 -60 -36 -56 -58Z', ok ? V('#f0687a', '#b9304a') : V('#a59f9f', '#7f7a7e')) + (ok
    ? line('M-54 -56 C-44 -56 -42 -36 -30 -30 C-12 -24 14 -26 24 -34 C34 -44 46 -42 48 -34', '#ffe08a', 3.400) + p('M-38 -38 C-20 -28 6 -30 18 -36 L16 -46 L-34 -50Z', '#4f9a72') + rect(-30, -62, 20, 24, '#6fa0dc', 2) + rect(-22, -62, 4, 24, '#ffe08a') + rect(-8, -56, 18, 20, '#ffd98b', 2) + rect(-1, -56, 4, 20, '#cf4560') + holly(-2, -14, .4, 0) + [-34, 26].map(x => dot(x, -18, 3, '#ffe08a')).join('')
    : line('M-40 -30 L-24 -16 M10 -26 L26 -14', '#5f5a5e', 2.600) + p('M-60 -56 C-50 -68 -38 -48 -26 -44 C-8 -38 10 -40 24 -48 C38 -58 54 -52 54 -40 C40 -40 30 -32 14 -30 C-10 -26 -28 -30 -40 -44Z', '#f3f8fd')));

  const layers = {
    lane: [() => p(LANE, '#dce8f4') + line('M396 282 L390 330 M414 300 L404 390 M380 350 L352 440 M400 400 L392 470', '#b3c9e0', 3, 'opacity=".7" stroke-dasharray="10 14"'),
      () => p(LANE, V('#c3b6b0', '#a3958f'), 'stroke="#ffffff" stroke-width="9" stroke-linejoin="round"') + scatter(64, 51, (r, a) => { const y = 274 + a * 200, t = (y - 266) / 214, l = 389 - t * 84, w = 26 + t * 100; return el(l + r() * w, y, 5 + t * 8, 2.600 + t * 3.600, r() < .5 ? '#d9cec8' : '#b9aaa3'); })],
    tree: [() => tree(false), () => tree(true)],
    cottages: [() => COTTAGES.map(([x, y, k, a, b, d]) => cottage(x, y, k, a, b, d, false)).join(''), () => COTTAGES.map(([x, y, k, a, b, d], i) => cottage(x, y, k, a, b, d, true, i % 3 === 0)).join('')],
    bakery: [() => shop(250, 306, false), () => shop(250, 306, true, BAKERY)],
    toyshop: [() => shop(562, 306, false), () => shop(562, 306, true, TOYS)],
    lamps: [() => LAMPS.map(([x, y]) => lamp(x, y, false)).join(''), () => LAMPS.map(([x, y]) => lamp(x, y, true)).join('')],
    pond: [() => pond(false), () => pond(true)],
    market: [
      () => at(66, 404, 0, 1, shadow(0, 2, 46, 6) + rect(-40, -14, 78, 8, '#9a95a0', 2) + rect(-30, -24, 60, 8, '#8a8590', 2) + line('M-34 -26 L-40 -54 M30 -24 L34 -44', '#9a95a0', 5) + p('M-44 -22 C-30 -38 -10 -30 4 -32 C22 -38 38 -30 42 -20 C20 -16 -20 -14 -44 -22Z', '#f7fbff')),
      () => stall(146, 392, .86, '#5fa37c', [-28, -12, 6, 24].map((x, i) => p(`M${x - 6} -50 L${x + 6} -50 L${x + 7} -36 L${x + 3} -33 L${x - 7} -35Z`, ['#ff9aa8', '#8fb4e0', '#ffd98b', '#c9a8e8'][i])).join('') + line('M-36 -51 L36 -51', '#e9c08a', 2.400)) + stall(56, 420, 1, '#e4687a', [-28, -14, 0, 14, 28].map((x, i) => i % 2 ? dot(x, -38, 6.500, '#8a4f28') + dot(x - 3, -40, 1.500, '#fff') : p(`M${x - 6} -44 L${x + 6} -44 L${x} -30Z`, '#fffaf0') + dot(x - 2, -45, 4, '#8a4f28') + dot(x + 3, -45, 4, '#a8603c')).join('') + `<g class="steam">${line('M-14 -54 q-4 -5 0 -10', '#fff', 2.400, 'opacity=".8"')}</g>`)],
    snowman: [() => at(236, 444, 0, 1, heap(0, 2, .56) + dot(26, -4, 9, V('#ffffff', '#c3d7ea'))), () => snowman],
    sleigh: [() => sleigh(false), () => sleigh(true)],
    drifts: [
      () => heap(92, 356, .9) + heap(250, 344, .7, -1) + heap(396, 376, 1.050) + heap(560, 348, .7) + heap(330, 466, 1.200, -1) + heap(134, 474, 1.200) + heap(590, 474, 1.100) + heap(752, 350, .8, -1) + heap(472, 318, .5) + heap(774, 478, .9),
      () => [[300, 456], [310, 446], [322, 440], [334, 428], [578, 466], [592, 462], [606, 466], [620, 461]].map(([x, y]) => el(x, y, 3.400, 2.200, '#a9c2dc')).join('') + bigPine(20, 476, .9) + bigPine(784, 474, .95) + at(318, 474, 0, .5, holly(0, 0, 1, -10)) + at(706, 474, 0, .5, holly(0, 0, 1, 12)) + at(160, 474, 0, .5, holly(0, 0, 1, 0))],
    lights: [
      () => '',
      () => { const AUR = (d, c) => p(d, c, 'class="glow"');
        let out = '<defs><linearGradient id="aurA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ff0c8" stop-opacity="0"/><stop offset=".6" stop-color="#8ff0c8" stop-opacity=".6"/><stop offset="1" stop-color="#8ff0c8" stop-opacity="0"/></linearGradient><linearGradient id="aurB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a0ff" stop-opacity="0"/><stop offset=".6" stop-color="#c9a0ff" stop-opacity=".55"/><stop offset="1" stop-color="#c9a0ff" stop-opacity="0"/></linearGradient></defs>' +
          AUR('M0 20 C120 -20 210 60 340 16 C460 -20 620 50 800 6 L800 92 C620 136 460 66 340 100 C210 146 120 60 0 104Z', 'url(#aurA)') + AUR('M0 -30 C160 20 300 -40 460 -6 C600 24 700 -20 800 -10 L800 56 C700 46 600 90 460 60 C300 26 160 86 0 40Z', 'url(#aurB)');
        // coloured bulbs from roof to roof
        [[8, 256, 28, 270, 54, 202], [54, 202, 100, 246, 142, 202], [142, 202, 166, 256, 198, 226], [302, 226, 316, 256, 330, 232], [470, 232, 486, 256, 510, 226], [614, 226, 636, 254, 664, 202], [664, 202, 706, 246, 750, 202], [750, 202, 776, 268, 800, 250]].forEach(([ax, ay, bx, by, cx, cy], s) => { out += line(`M${ax} ${ay} Q${bx} ${by} ${cx} ${cy}`, '#4b5878', 1.800);
          const n = Math.max(3, Math.round((cx - ax) / 13)); for (let i = 1; i < n; i++) { const t = i / n, u = 1 - t, x = u * u * ax + 2 * u * t * bx + t * t * cx, y = u * u * ay + 2 * u * t * by + t * t * cy, c = ['#ffd45e', '#ff7f8f', '#8ff0a8', '#8fd3ff'][(i + s) % 4]; out += `<circle class="glow" cx="${x}" cy="${y + 4}" r="14" fill="url(#lamp)"/>` + el(x, y + 4, 3.600, 4.800, c); } });
        return out + LAMPS.map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y - 91}" r="52" fill="url(#lamp)"/>`).join('') + [[402, 130, 46], [402, 210, 80], [232, 285, 40], [544, 285, 40], [34, 270, 22], [74, 270, 22], [124, 266, 22], [160, 266, 22], [646, 266, 22], [682, 266, 22], [730, 270, 22], [770, 270, 22], [56, 378, 46], [146, 356, 40]].map(([x, y, r]) => `<circle class="glow" cx="${x}" cy="${y}" r="${r}" fill="url(#lamp)" opacity=".8"/>`).join(''); }]
  };
  // Gently falling snow, in front of everything.
  const over = () => '<g class="snowfall">' + [0, -480].map(o => scatter(34, 88, (r, a) => dot((a * 800).toFixed(0), (o + r() * 480).toFixed(0), (1.200 + r() * 1.800).toFixed(1), '#ffffff', `opacity="${(.6 + r() * .4).toFixed(2)}"`))).join('') + '</g>';
  window.Scene.sets.village = { label: 'Your snowy village', under, over, layers, top: 'lights',
    order: ['tree', 'lane', 'cottages', 'bakery', 'toyshop', 'lamps', 'pond', 'market', 'snowman', 'sleigh', 'drifts'] };
})();
