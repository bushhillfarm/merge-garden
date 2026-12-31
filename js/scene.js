/* Merge Garden: the picture of the garden. Each job has a "before" and an "after". */
(function () {
  'use strict';
  const { R, V, H, at, el, p, line, leaf, daisy, tulip, rose } = window.Art.kit;
  // Repeatable scatter, so the garden looks the same every time.
  function scatter(count, seed, make) {
    let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: count }, () => make(r, r())).join('');
  }
  const rect = (x, y, w, h, fill, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="${fill}"/>`;
  const tuft = (x, y, k, col) => at(x, y, 0, k, line('M0 0 C-2 -8 -6 -12 -9 -14 M0 0 C0 -9 0 -14 1 -18 M0 0 C2 -8 6 -11 10 -13', col || '#5f9a4c', 2.4));
  const weeds = (x, y, k) => at(x, y, 0, k, line('M0 0 C-4 -16 -12 -22 -18 -24 M0 0 C0 -18 -2 -28 2 -36 M0 0 C4 -14 12 -20 18 -20 M0 0 C-2 -10 -14 -10 -22 -8', '#8d8a52', 3) + el(2, -36, 3, 5, '#b3a56a') + el(-18, -24, 3, 4, '#b3a56a'));
  const bush = (x, y, k, a, b) => at(x, y, 0, k, el(-22, -14, 22, 18, V(a, b)) + el(22, -14, 22, 18, V(a, b)) + el(0, -24, 26, 24, V(a, b)));

  const bramble = (x, y, k) => at(x, y, 0, k,
    el(0, -14, 74, 26, '#57693c') + el(-34, -28, 34, 24, '#64763f') + el(30, -30, 38, 26, '#5d7040') +
    line('M-74 0 C-60 -62 -14 -66 4 -4 M-34 0 C-16 -76 44 -72 52 -2 M6 0 C24 -58 70 -52 80 0 M-58 -10 C-30 -40 30 -44 66 -14', '#6d4c3c', 4) +
    scatter(16, 77, r => leaf(-66 + r() * 128, -8 - r() * 42, 15, 6, r() * 360, r() < .5 ? '#77904a' : '#8b9a50')) +
    scatter(9, 31, r => `<circle cx="${-60 + r() * 120}" cy="${-10 - r() * 38}" r="4" fill="#51354f"/>`));

  const lavender = (x, y, k) => at(x, y, 0, k, [-26, -17, -9, 0, 9, 17, 26].map((a, i) => at(0, 0, a, 1,
    line('M0 0 L0 -30', '#7da06a', 2.4) + [0, 1, 2, 3, 4].map(j => el(0, -30 - j * 5, 4.4 - j * .5, 3.6, i % 2 ? '#9b7fd1' : '#b79be6')).join(''))).join('') + el(0, 0, 17, 6, '#7da06a'));

  const bricks = (x, w) => rect(x, 176, w, 80, V('#d99a78', '#b8715a')) +
    line([190, 204, 218, 232, 246].map(y => `M${x} ${y} L${x + w} ${y}`).join(' '), '#f0c9ae', 1.6, 'opacity=".6"') +
    line(Array.from({ length: 5 }, (_, r) => Array.from({ length: Math.floor(w / 28) }, (_, c) => { const bx = x + c * 28 + (r % 2 ? 22 : 8); return bx < x + w ? `M${bx} ${177 + r * 14} l0 12` : ''; }).join(' ')).join(' '), '#f0c9ae', 1.6, 'opacity=".5"') +
    rect(x - 4, 168, w + 8, 11, '#c98868', 4);

  // The fixed background.
  const backdrop = () => rect(0, 0, 800, 270, V('#a9d8ee', '#fdf0d5')) +
    '<circle cx="640" cy="62" r="60" fill="#fff6d2" opacity=".5"/><circle cx="640" cy="62" r="30" fill="#ffe9a3"/>' +
    `<g class="cloud c1" fill="#fff" opacity=".85">${el(130, 62, 44, 15, '#fff')}${el(108, 54, 24, 15, '#fff')}${el(146, 48, 28, 19, '#fff')}</g>` +
    `<g class="cloud c2" fill="#fff" opacity=".7">${el(470, 42, 38, 12, '#fff')}${el(454, 35, 20, 13, '#fff')}${el(484, 32, 22, 15, '#fff')}</g>` +
    p('M0 172 C130 116 260 150 380 160 C520 172 640 112 800 154 L800 270 L0 270Z', V('#bcd9a4', '#a3c98c')) +
    // a round-towered flint church, as found in Suffolk
    at(560, 146, 0, 1, rect(-6, -48, 24, 52, H('#e3ddd0', '#b8b0a2'), 3) + rect(-8, -52, 28, 6, '#c9c1b2', 2) + p('M18 4 L18 -20 L42 -36 L68 -20 L68 4Z', '#d8d1c2') + p('M14 -20 L42 -40 L72 -20Z', '#b08068') + rect(3, -38, 5, 11, '#7f8890', 2.5) + rect(38, -14, 9, 18, '#7f8890', 4)) +
    scatter(9, 5, (r, a) => el(a * 800, 164 + r() * 10, 18 + r() * 14, 14 + r() * 9, '#8fbd7e')) +
    p('M0 188 C200 160 340 190 470 182 C620 172 700 190 800 180 L800 280 L0 280Z', '#8fbf74');

  const lawn = () => rect(0, 250, 800, 230, V('#9bcf77', '#6fae58')) +
    scatter(46, 9, (r, a) => tuft(a * 800, 275 + r() * 200, .5 + r() * .4, r() < .5 ? '#7cba61' : '#8bc76c'));

  const PATH = 'M368 252 L432 252 C446 330 480 400 530 480 L270 480 C322 400 354 330 368 252Z';
  const stones = [[400, 268, 24, 7], [386, 288, 20, 7], [420, 292, 21, 7], [402, 312, 30, 9], [372, 336, 25, 9], [428, 338, 28, 10], [392, 364, 38, 11], [447, 372, 24, 11], [348, 392, 32, 12], [420, 402, 40, 13], [474, 412, 26, 12], [364, 434, 42, 14], [446, 446, 44, 15], [316, 462, 34, 13], [392, 472, 36, 12], [500, 470, 32, 13]];

  const glassFrame = fixed => at(118, 0, 0, 1,
    p('M-84 268 L-84 170 L0 116 L84 170 L84 268Z', fixed ? V('#e4f7f6', '#b9e2df') : V('#bdc9bd', '#98a894'), 'opacity=".94"') +
    (fixed ? leaf(-60, 262, 40, 12, -80) + leaf(-52, 262, 34, 10, -50) + leaf(-24, 262, 50, 12, -98) + leaf(-20, 262, 38, 11, -60) + '<circle cx="-30" cy="226" r="7" fill="#e5533f"/><circle cx="-14" cy="238" r="7" fill="#f07b45"/>' +
      leaf(54, 262, 46, 12, -100) + leaf(58, 262, 36, 10, -60) + '<circle cx="50" cy="232" r="6" fill="#f6c244"/>' + p('M-70 178 L-20 146 L-60 240 L-74 246Z', '#fff', 'opacity=".4"')
      : p('M-80 200 L-52 180 L-46 214 L-62 230Z', '#6b7a68') + p('M26 160 L48 164 L42 194 L24 188Z', '#6b7a68') + line('M-20 150 L-8 176 L-24 194 M56 230 L70 214 L66 200', '#eef3ec', 2) + weeds(-54, 268, 1.1) + weeds(50, 268, 1)) +
    line('M-84 268 L-84 170 L0 116 L84 170 L84 268Z M-84 170 L84 170 M-42 143 L-42 268 M42 143 L42 268 M-84 220 L-14 220 M14 220 L84 220', fixed ? '#ffffff' : '#a99f8b', 5) +
    rect(-15, 178, 30, 90, fixed ? '#7fc0b2' : '#9a8f78', 3) + rect(-9, 185, 18, 38, fixed ? '#d9f4f1' : '#7f8b7b', 2) + `<circle cx="9" cy="234" r="2.6" fill="#fff"/>` + rect(-90, 264, 180, 9, fixed ? '#cf9270' : '#a08672', 3));

  const gateBars = fixed => fixed
    ? [0, 1, 2, 3, 4].map(i => rect(371 + i * 12, 194 - [0, 7, 10, 7, 0][i], 9, 62 + [0, 7, 10, 7, 0][i], V('#8fd0c0', '#5aa797'), 4)).join('') + rect(369, 206, 62, 7, '#4b9585', 2) + rect(369, 238, 62, 7, '#4b9585', 2) + '<circle cx="424" cy="225" r="3.5" fill="#f6c244"/>'
    : at(372, 256, -13, 1, [0, 1, 3].map(i => rect(i * 12, -60, 9, 60, '#a09078', 3)).join('') + rect(0, -48, 50, 6, '#8b7c66', 2) + rect(0, -16, 40, 6, '#8b7c66', 2)) + at(424, 256, 38, 1, rect(0, -44, 8, 44, '#a09078', 3));
  const arch = col => line('M358 256 L358 146 C358 96 442 96 442 146 L442 256', col, 8) + line('M366 170 L434 170 M362 140 L376 128 M424 128 L438 140', col, 3.5);

  const bench = (a, b, tilt) => at(610, 306, tilt, 1, rect(-56, -8, 7, 30, b, 2) + rect(49, -8, 7, 30, b, 2) + [0, 1, 2].map(i => rect(-58, -46 + i * 12, 116, 8, a, 3)).join('') +
    rect(-60, -12, 120, 9, a, 3) + rect(-60, -4, 120, 4, b, 2) + rect(-62, -30, 6, 28, b, 2) + rect(56, -30, 6, 28, b, 2));
  const birdbath = (ok) => at(268, 352, ok ? 0 : 0, 1, el(0, 0, 26, 7, '#33502a', 'opacity=".2"') + (ok
    ? p('M-8 -4 L-5 -48 L5 -48 L8 -4Z', H('#f0ebe0', '#bdb5a6')) + el(0, -2, 18, 6, '#d2cabb') + p('M-32 -58 C-28 -40 28 -40 32 -58Z', H('#f6f1e6', '#c2baab')) + el(0, -58, 32, 8, '#e8e2d5') + el(0, -58, 26, 5.5, '#8fd3ea') + el(-8, -59, 9, 1.6, '#fff', 'opacity=".7"') +
      at(16, -72, 0, .32, el(0, 0, 27, 25, '#a8826a') + el(12, 5, 17, 18, '#ee7a42') + '<circle cx="18" cy="-22" r="16" fill="#a8826a"/><circle cx="23" cy="-24" r="3.6" fill="#222"/>' + p('M33 -24 L46 -18 L33 -15Z', '#e8b04a') + p('M-22 0 L-50 -14 L-44 6Z', '#8a6851'))
    : p('M-8 -4 L-5 -40 L7 -36 L8 -4Z', '#b3ac9a') + at(24, -8, 58, 1, p('M-30 0 C-26 16 26 16 30 0Z', '#c0b9a7') + el(0, 0, 30, 7, '#a59e8d')) + tuft(-14, 2, 1.2, '#8d8a52')));

  const LAYERS = {
    path: [
      () => p(PATH, '#8f9a5c') + stones.filter((_, i) => i % 3 === 0).map(([x, y, a, b]) => el(x, y, a * .8, b * .8, '#a8a48c')).join('') + scatter(15, 21, r => { const y = 275 + r() * 195, w = 26 + (y - 252) * .4; return weeds(400 + (r() - .5) * 2 * w, y, .7); }),
      () => p(PATH, V('#e6cfa2', '#d3b27e')) + stones.map(([x, y, a, b]) => el(x, y + 2, a, b, '#b5966a') + el(x, y, a, b, V('#f7eedd', '#ddcbb0'))).join('')],
    greenhouse: [() => glassFrame(false), () => glassFrame(true)],
    border: [
      () => [[206, 150], [446, 354]].map(([x, w]) => el(x + w / 2, 260, w / 2, 9, '#a58a62')).join('') + [226, 268, 318, 470, 540, 612, 690, 760].map((x, i) => weeds(x, 262, .8 + (i % 3) * .15)).join(''),
      () => [[204, 154], [444, 360]].map(([x, w]) => el(x + w / 2, 262, w / 2, 12, V('#8f6442', '#6b4429'))).join('') +
        [214, 240, 266, 292, 318, 342, 458, 486, 514, 542, 570, 598, 626, 654, 682, 708, 734, 760, 786].map((x, i) => {
          const y = 262 + (i % 2) * 5, kind = i % 4;
          return leaf(x, y, 18, 6, -120) + leaf(x, y, 18, 6, -60) + line(`M${x} ${y} L${x} ${y - 28}`, '#4f9a4a', 3) +
            (kind === 0 ? tulip(x, y - 34, .72, 0, '#ff9f98', '#df4353') : kind === 1 ? daisy(x, y - 32, .55, 0) : kind === 2 ? tulip(x, y - 38, .72, 0, '#ffd45e', '#f0a02c') : at(x, y - 34, 0, .5, rose(0, 0, 1, '#d9b4f5', '#9a6ad0')));
        }).join('')],
    gate: [() => gateBars(false), () => gateBars(true)],
    roses: [
      () => arch('#a39880') + line('M358 256 C350 220 364 200 356 170 C352 150 362 140 366 130', '#8d7a55', 3),
      () => arch('#ffffff') + scatter(44, 14, (r, a) => { const t = a * Math.PI, side = r(); return side < .5 ? leaf(side < .25 ? 358 : 442, 140 + r() * 108, 17, 6, r() * 360) : leaf(400 - Math.cos(t) * 43, 148 - Math.sin(t) * 40, 17, 6, r() * 360, r() < .5 ? '#6fb35c' : '#8cc86c'); }) +
        [[358, 238], [354, 208], [361, 180], [355, 152], [366, 126], [384, 112], [404, 108], [422, 115], [438, 130], [443, 156], [438, 184], [445, 212], [440, 240]].map(([x, y], i) => rose(x, y, .4, i % 3 ? '#ffb0bf' : '#fff0f2', i % 3 ? '#e25a7e' : '#f3a5b6')).join('')],
    bench: [
      () => bench('#a59a86', '#83796a', -4) + weeds(570, 332, 1) + weeds(646, 330, .9),
      () => el(610, 328, 68, 8, '#33502a', 'opacity=".2"') + bench('#7fc4d4', '#4f98ab', 0) + at(580, 284, -8, 1, rect(-12, -12, 24, 22, '#ffd98b', 5) + daisy(0, -1, .4, 0)) + at(636, 284, 8, 1, rect(-12, -12, 24, 22, '#f7a8bd', 5))],
    hive: [
      () => at(738, 322, 0, 1, rect(-22, -8, 44, 8, '#a09078', 2) + weeds(-12, 0, 1.1) + weeds(12, 2, .9)),
      () => at(738, 326, 0, 1, el(0, 2, 34, 7, '#33502a', 'opacity=".2"') + rect(-24, -6, 6, 10, '#a8713c') + rect(18, -6, 6, 10, '#a8713c') + [0, 1, 2].map(i => rect(-26 + i * 2, -24 - i * 18, 52 - i * 4, 19, V('#fffaf0', '#ecd9b4'), 3)).join('') + p('M-28 -60 L0 -80 L28 -60Z', V('#ffd772', '#eba93a')) + rect(-9, -12, 18, 5, '#7d4f28', 2)) +
        [[690, 262], [712, 232], [768, 246], [700, 300]].map(([x, y], i) => `<g class="bee b${i}">${el(x, y - 4, 4, 3, '#fff', 'opacity=".8"') + el(x, y, 5, 3.6, '#f6b73c') + line(`M${x} ${y - 3} l0 6`, '#4b3a2f', 1.6)}</g>`).join('')],
    birdbath: [() => birdbath(false), () => birdbath(true)],
    vegbed: [
      () => el(120, 326, 96, 28, '#8b9a58') + weeds(64, 336, 1) + weeds(112, 326, 1.2) + weeds(168, 340, 1),
      () => p('M34 302 L206 302 L222 354 L18 354Z', V('#8f6442', '#6b4429')) + line('M34 302 L206 302 L222 354 L18 354Z', '#c08748', 7) + line('M30 319 L210 319 M26 336 L214 336', '#a87850', 2) +
        [52, 88, 124, 160, 194].map(x => at(x, 316, 0, .8, leaf(0, 0, 14, 6, -140) + leaf(0, 0, 14, 6, -40) + leaf(0, 0, 16, 6, -90))).join('') +
        [44, 82, 120, 158, 196].map((x, i) => i % 2 ? el(x, 336, 13, 8, '#a8d873') + el(x, 333, 8, 6, '#c9ec94') : at(x, 340, 0, .36, el(-9, 0, 15, 17, '#f0902f') + el(9, 0, 15, 17, '#e57e25') + el(0, 0, 11, 18, '#ffb95e'))).join('')],
    pond: [
      () => el(648, 408, 112, 38, '#9a8c5e') + el(648, 412, 84, 25, '#85774d') + line('M600 408 l14 8 l-6 12 M660 402 l10 12 l18 2 M632 426 l12 -6', '#6b5f3c', 2.5) + weeds(566, 420, 1.2) + weeds(722, 424, 1.2),
      () => el(648, 410, 122, 44, '#d9cdb7') + scatter(1, 3, () => '') + Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2; return el(648 + Math.cos(a) * 117, 410 + Math.sin(a) * 41, 14, 8, i % 2 ? '#c5bdae' : '#ded6c8'); }).join('') +
        el(648, 408, 104, 33, V('#a6e0ee', '#4fa9c8')) + `<g class="ripple">${el(620, 398, 26, 3, '#fff', 'opacity=".5"') + el(690, 416, 20, 2.4, '#fff', 'opacity=".4"')}</g>` +
        [[590, 414, 17], [612, 424, 13], [704, 398, 16]].map(([x, y, r]) => el(x, y, r, r * .42, '#5da552')).join('') + at(590, 409, 0, .36, el(0, 4, 20, 9, '#f58fb1') + p('M-14 4 L0 -16 L14 4Z', '#ffc1d6')) + at(704, 393, 0, .36, el(0, 4, 20, 9, '#fff') + p('M-14 4 L0 -16 L14 4Z', '#fff4c9')) +
        [744, 752, 760].map((x, i) => line(`M${x} 424 L${x + i * 2 - 2} ${372 - i * 6}`, '#5f9a4c', 3) + el(x + i * 2 - 2, 372 - i * 6, 4, 11, '#8a5a34')).join('')],
    brambles: [
      () => bramble(92, 458, 1.25) + bramble(258, 398, .8) + bramble(716, 470, 1.15) + bramble(520, 352, .8) + bramble(400, 300, .75),
      () => lavender(58, 458, 1.15) + lavender(108, 468, 1.25) + lavender(160, 460, 1.05) + scatter(16, 44, (r, a) => at(a < .5 ? 40 + a * 440 : 520 + (a - .5) * 520, 372 + r() * 98, 0, .24, daisy(0, 0, 1, 0))) + lavender(752, 474, 1)],
    lanterns: [
      () => '',
      () => { let out = line('M34 122 Q200 176 358 120 M442 120 Q610 176 776 116', '#7a6a55', 2.4) + rect(772, 112, 7, 146, '#a8713c', 3) + rect(30, 118, 7, 60, '#a8713c', 3), cols = ['#ffd45e', '#f58fb1', '#8fd3ea', '#b79be6', '#a8d873'];
        [[34, 122, 200, 176, 358, 120], [442, 120, 610, 176, 776, 116]].forEach(([ax, ay, bx, by, cx, cy]) => { for (let i = 1; i < 10; i++) { const t = i / 10, u = 1 - t, x = u * u * ax + 2 * u * t * bx + t * t * cx, y = u * u * ay + 2 * u * t * by + t * t * cy;
          out += i % 2 ? `<circle class="glow" cx="${x}" cy="${y + 13}" r="40" fill="url(#lamp)"/>` + rect(x - 7, y + 4, 14, 18, '#fff0bd', 6) + rect(x - 5, y + 2, 10, 4, '#7a6a55', 1) : p(`M${x - 9} ${y} L${x + 9} ${y} L${x} ${y + 17}Z`, cols[i % 5]); } });
        return out; }]
  };
  const ORDER = ['greenhouse', 'border', 'path', 'gate', 'roses', 'bench', 'hive', 'birdbath', 'vegbed', 'pond', 'brambles'];

  const flies = scatter(14, 63, (r, a) => `<circle class="fly" cx="${a * 800}" cy="${200 + r() * 250}" r="3" style="animation-delay:-${(r() * 8).toFixed(1)}s"/>`);

  // Each corner has its own picture. `under` never changes, `top` shines through the evening.
  const sets = {
    garden: { label: 'Your garden', under: () => backdrop() + bricks(0, 354) + bricks(446, 354) + lawn(), order: ORDER, top: 'lanterns', layers: LAYERS }
  };
  let host;
  window.Scene = {
    sets, kit: { scatter, rect, tuft, weeds },
    install(node, id) {
      const set = sets[id];
      const layer = k => `<g data-k="${k}">${set.layers[k].map((f, i) => `<g class="${i ? 'after' : 'before'}">${f()}</g>`).join('')}</g>`;
      host = node;
      host.classList.remove('ready', 'big');
      node.setAttribute('aria-label', set.label + '. Tap to see it larger.');
      node.innerHTML = `<svg viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="lamp"><stop offset="0" stop-color="#ffe3a0"/><stop offset=".35" stop-color="#ffd88a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd88a" stop-opacity="0"/></radialGradient></defs><g id="world">${set.under()}` +
        set.order.map(layer).join('') +
        (set.over ? set.over() : '') + `</g><rect class="dusk" width="800" height="480" fill="#1c2858"/>${layer(set.top)}<g class="flies">${flies}</g></svg>`;
    },
    show(done, tasks) {
      tasks.forEach((t, i) => host.querySelector(`[data-k="${t.id}"]`).classList.toggle('done', i < done));
      host.style.setProperty('--life', (0.62 + 0.38 * Math.min(1, done / 10)).toFixed(3));
    },
    // Fade changes in, but only once the picture is up as the player left it.
    settle() { setTimeout(() => host.classList.add('ready'), 100); },
    celebrate(id) {
      const g = host.querySelector(`[data-k="${id}"]`);
      g.classList.remove('fresh'); void g.getBoundingClientRect(); g.classList.add('fresh');
    }
  };
})();
