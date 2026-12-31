/* Merge Garden: what you see and touch. The rules live in engine.js. */
(function () {
  'use strict';
  const G = window.Garden, Art = window.Art, $ = id => document.getElementById(id);
  const SAVES = ['merge-garden-1', 'merge-garden-2', 'merge-garden-3', 'merge-garden-4'], PREFS = 'merge-garden-prefs';
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window: play on */ } };

  const prefs = Object.assign({ sound: false, night: false, corner: 0 }, read(PREFS));
  const fresh = k => G.create((Date.now() ^ (Math.random() * 1e9)) >>> 0, k);
  // Each corner is saved on its own, so nothing that happens in one can disturb the other.
  const load = k => { const saved = read(SAVES[k]); return G.valid(saved) && (saved.corner || 0) === k ? saved : fresh(k); };
  const progress = k => k === corner ? s : load(k);
  // Each corner opens when the one before it is finished.
  const isOpen = k => !k || progress(k - 1).done === G.CORNERS[k - 1].tasks.length;
  let corner = G.CORNERS[prefs.corner] ? prefs.corner : 0, s = load(corner);
  if (!isOpen(corner)) { corner = 0; s = load(0); }
  let selected = -1, undo = null, drag = null, idle = 0, admired = false, lastOrders = [];
  const cells = [];

  const SEA_NOTES = ['Wish you were here.', 'The tide always turns.', 'Take the long way home.', 'Finders keepers!', 'Paddle first, tidy later.', 'Save me an ice cream.',
    'Look up. Nice clouds.', 'With love from the waves.', 'Dance like a crab.', 'You are doing nicely.', 'Shells are sea postcards.', 'Rest is allowed.',
    'I saw a whale. Probably.', 'Best served with chips.', 'Listen for the bell buoy.', 'Hello from over there!'];
  const WOOD_NOTES = ['Off they go, like tiny stars.', 'One of them winked at you.', 'They know the way home.', 'Follow the little lights.', 'They wrote your name, nearly.', 'Shh. They are dancing.',
    'The dark is only a blanket.', 'One stayed to say thank you.', 'They will light the path for you.', 'A very small firework display.', 'Slow is a good speed.', 'They like it here.'];
  const SNOW_NOTES = ['To you, from the snow.', 'Wrapped by very cold paws.', 'No peeking. Oh, too late.', 'The bow took three goes.', 'Something warm for later.', 'Do not eat the ribbon.',
    'Hello from the hilltop!', 'Keep your ears cosy.', 'It snowed just for you.', 'Shake it. No, gently.', 'Made with mittens on.', 'There is always room for pudding.'];
  const WORDS = [
    { place: 'garden', hidden: 'Overgrown', start: 'Tap the seed bag to get some seeds.', friends: 'Clover, Barley',
      hello: ['Hello! I am Clover.', 'This garden has been asleep for years. Shall we wake it up, one little corner at a time?'] },
    { place: 'seaside', hidden: 'Under the sand', start: 'Tap the bucket and spade to go beachcombing.', friends: 'Clover, Barley',
      hello: ['The sea!', 'I knew I could smell it. Nobody has looked after this beach for years. Shall we?'],
      gift: 'Message in a bottle', open: 'A message in a bottle! Tap it to open it.', arrives: 'Something has washed up: a message in a bottle! Tap it.',
      picture: () => Art.bottle, notes: SEA_NOTES, says: (note, what) => `\u201c${note}\u201d Inside: ${what}.` },
    { place: 'woodland', hidden: 'Under the leaves', start: 'Tap the mossy log to see what is growing.', friends: 'Clover, Russet',
      hello: ['Into the woods!', 'It is very quiet in here, and very tangled. But look at the light. Shall we see what is under all these leaves?'],
      gift: 'Jar of fireflies', open: 'A jar of fireflies! Tap it to let them go.', arrives: 'Something is twinkling: a jar of fireflies! Tap it.',
      picture: () => Art.jar, notes: WOOD_NOTES, says: (note, what) => `${note} Left behind: ${what}.` },
    { place: 'village', hidden: 'Under the snow', stuck: 'frozen in', start: 'Tap the snowdrift to dig in the snow.', friends: 'Clover, Holly',
      hello: ['It is snowing!', 'I have never seen so much of it. Look, there is a chimney! There must be a whole village under there. Shall we dig it out?'],
      gift: 'Little parcel', open: 'A little parcel! Tap it to unwrap it.', arrives: 'Someone has left you a little parcel! Tap it.',
      picture: () => Art.parcel, notes: SNOW_NOTES, says: (note, what) => `\u201c${note}\u201d Inside: ${what}.` }];
  const stuck = () => WORDS[corner].stuck || 'tangled';

  /* ---------- drawing ---------- */
  const name = c => c.bottle ? WORDS[corner].gift : c.gen ? G.CHAINS[c.gen].source : G.CHAINS[c.c].items[c.l - 1];
  const picture = c => c.bottle ? WORDS[corner].picture() : c.gen ? Art.source(c.gen) : Art.item(c.c, c.l);

  function drawBoard(fx) {
    const wanted = new Set();
    s.orders.forEach(o => G.matchOrder(s, o).forEach(i => i !== null && wanted.add(i)));
    s.cells.forEach((c, i) => {
      const b = cells[i], key = c ? (c.bottle ? 'bottle' : c.gen || c.c + c.l) + (c.s || 0) : '';
      if (b.dataset.key !== key) {
        b.dataset.key = key;
        b.innerHTML = c && c.s !== G.HIDDEN ? `<span class="pic">${picture(c)}</span>` : '';
        b.setAttribute('aria-label', !c ? 'Empty' : c.s === G.HIDDEN ? WORDS[corner].hidden : name(c) + (c.s ? ', ' + stuck() : ''));
      }
      b.className = 'cell' + ((i % 7 + (i / 7 | 0)) % 2 ? ' odd' : '') + (!c ? '' : c.gen ? ' gen' : c.bottle ? ' item bottle' : c.s === G.HIDDEN ? ' hidden' : c.s ? ' tangled' : ' item') +
        (i === selected ? ' sel' : '') + (wanted.has(i) ? ' wanted' : '');
    });
    if (fx) fx();
  }

  function drawOrders() {
    const box = $('orders');
    s.orders.forEach((o, k) => {
      const have = G.matchOrder(s, o), ready = !have.includes(null);
      let b = box.children[k];
      if (!b) { b = document.createElement('button'); b.type = 'button'; box.append(b); b.addEventListener('click', () => tapOrder(k)); }
      const key = JSON.stringify([o, have.map(i => i !== null)]);
      if (b.dataset.key === key) return;
      b.dataset.key = key;
      b.className = 'order' + (ready ? ' ready' : '') + (lastOrders[k] !== o.id ? ' new' : '');
      lastOrders[k] = o.id;
      const list = o.wants.map(w => G.CHAINS[w.c].items[w.l - 1]);
      b.setAttribute('aria-label', `${G.PEOPLE[o.who].name} would like: ${list.join(' and ')}. Worth ${G.reward(o)} sunshine.${ready ? ' Ready to give.' : ''}`);
      b.innerHTML = `<span class="face">${Art.person(o.who)}</span><span class="wants${o.wants.length > 1 ? ' two' : ''}">` +
        o.wants.map((w, i) => `<span class="${have[i] !== null ? 'have' : ''}">${Art.item(w.c, w.l)}</span>`).join('') +
        `</span><span class="say">${ready ? 'Give' : G.PEOPLE[o.who].name}<span class="pay"><i>${Art.sun}</i>${G.reward(o)}</span></span>`;
    });
  }

  function drawJob() {
    const t = G.tasks(s)[s.done];
    $('sunCount').textContent = s.sun;
    // How far through this corner: one little mark for each job.
    const all = G.tasks(s).length;
    $('levelName').textContent = G.cornerOf(s).name;
    $('pips').innerHTML = G.tasks(s).map((x, k) => `<i class="${k < s.done ? 'on' : ''}"></i>`).join('');
    $('levelCount').textContent = `${s.done} of ${all} jobs`;
    if (!t) {
      $('jobName').textContent = `The ${WORDS[corner].place} is finished!`;
      $('bar').hidden = true; $('jobBtn').disabled = false;
      $('jobBtn').textContent = nextCorner() ? `To the ${WORDS[nextCorner()].place}` : 'Visit the garden';
      return;
    }
    $('bar').hidden = false;
    $('jobName').textContent = t.name;
    $('bar').firstElementChild.style.width = Math.min(100, s.sun / t.cost * 100) + '%';
    $('jobBtn').disabled = s.sun < t.cost;
    $('jobBtn').textContent = s.sun < t.cost ? `${s.sun} of ${t.cost} sunshine` : 'Do this job';
  }

  function tell(text, pic, button, act) {
    $('infoText').textContent = text;
    $('infoPic').innerHTML = pic || '';
    $('infoBtn').hidden = !button;
    $('infoBtn').textContent = button || '';
    $('infoBtn').onclick = act || null;
  }

  function describe(i) {
    const c = s.cells[i];
    if (!c) return guide();
    if (c.s === G.HIDDEN) return tell(WORDS[corner].hidden + '. Merge something next to it to see what is here.');
    if (c.s) {
      return tell(`${name(c)}, ${stuck()}${stuck() === 'tangled' ? ' up' : ''}. Drag a matching one here to free it.`, picture(c));
    }
    if (c.bottle) return tell(WORDS[corner].open, picture(c));
    if (c.gen) return tell(`${name(c)}. Tap it as often as you like.`, picture(c));
    const next = G.CHAINS[c.c].items[c.l];
    const sun = Math.floor(G.worth(c.l) / 4);
    tell(next ? `${name(c)}. Two make: ${s.found[c.c] > c.l ? next.toLowerCase() : 'something new'}.` : `${name(c)}. The finest of its kind!`,
      picture(c), 'Compost' + (sun ? ` +${sun}` : ''), () => compost(i));
  }

  function guide() {
    const first = G.cornerOf(s).chains[0];
    if (!s.taps) return tell(WORDS[corner].start, Art.source(first));
    if (!s.merges) return tell('Drag one onto another that matches.', Art.item(first, 1));
    if (!s.served) return tell(WORDS[corner].friends + ' and friends ask for things. Merge to make them.', Art.person('clover'));
    if (!s.done) return tell('Visitors bring sunshine. Use it for the jobs.', Art.sun);
    tell('Take your time. Nothing here is in a hurry.');
  }

  function draw(fx) { drawBoard(fx); drawOrders(); drawJob(); write(SAVES[corner], s); idle = 0; }

  /* ---------- going from one corner to the other ---------- */
  function arrive() {
    Scene.install($('scene'), G.cornerOf(s).id);
    Art.install(); // after the scene, which adds colour blends of its own
    lastOrders = s.orders.map(o => o.id);
    applyPrefs(); draw(); Scene.show(s.done, G.tasks(s)); Scene.settle(); guide();
    if (s.taps || s.done) return;
    talk('clover', ...WORDS[corner].hello);
  }
  const nextCorner = () => (corner + 1) % G.CORNERS.length;
  function goTo(k) {
    if (!isOpen(k)) return;
    write(SAVES[corner], s);
    corner = prefs.corner = k; s = load(k);
    selected = -1; undo = null;
    arrive();
  }

  /* ---------- little effects ---------- */
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const middle = i => { const r = cells[i].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  function animate(i, cls, from) {
    const pic = cells[i].querySelector('.pic');
    if (!pic) return;
    if (from !== undefined) {
      const a = middle(from), b = middle(i);
      pic.style.setProperty('--dx', a[0] - b[0] + 'px'); pic.style.setProperty('--dy', a[1] - b[1] + 'px');
    }
    pic.classList.remove('pop', 'come'); void pic.offsetWidth; pic.classList.add(cls);
  }
  function sparks([x, y], count) {
    if (calm.matches) return;
    for (let k = 0; k < count; k++) {
      const d = document.createElement('i'), a = k / count * 6.283 + Math.random() * .5, r = 26 + Math.random() * 26;
      d.className = 'spark';
      d.style.cssText = `left:${x}px;top:${y}px;background:${['#f7a8bd', '#ffd35c', '#a8d873'][k % 3]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`;
      d.addEventListener('animationend', () => d.remove());
      document.body.append(d);
    }
  }

  /* ---------- playing ---------- */
  function drop(a, b) {
    const r = G.move(s, a, b);
    if (r.type === 'none') {
      if (r.tangled || (s.cells[b] && s.cells[b].s)) describe(b);
      return false;
    }
    undo = null;
    selected = s.cells[b] && s.cells[b].c ? b : -1;
    draw(() => {
      if (r.type === 'merge') {
        animate(b, 'pop'); r.revealed.forEach(i => animate(i, 'pop'));
        sparks(middle(b), r.isNew ? 12 : 6); Sound.play('merge', r.l);
        if (r.bottle >= 0) animate(r.bottle, 'pop');
      }
    });
    describe(b);
    if (r.type === 'merge' && r.isNew && r.l > 2) $('infoText').textContent = `New in your garden book: ${name(s.cells[b])}!`;
    if (r.bottle >= 0) tell(WORDS[corner].arrives, WORDS[corner].picture());
    else if (s.merges < 2 || (!s.served && r.type === 'merge')) guide();
    return true;
  }

  function tapSource(i) {
    const r = G.produce(s, i);
    selected = -1; undo = null;
    if (r.type === 'full') {
      drawBoard();
      return tell('The board is full. Merge a pair, or tap something you can spare and compost it.', picture(s.cells[i]));
    }
    draw(() => animate(r.at, 'come', i));
    Sound.play('tap'); guide();
  }

  function openBottle(i) {
    const r = G.openBottle(s, i);
    selected = -1; undo = null;
    draw(() => animate(i, 'pop'));
    sparks(middle(i), 10); Sound.play('serve');
    const { notes, says } = WORDS[corner];
    tell(says(notes[r.note % notes.length], name(s.cells[i]).toLowerCase()), picture(s.cells[i]));
  }

  function compost(i) {
    const r = G.compost(s, i);
    if (r.type !== 'compost') return;
    selected = -1;
    draw();
    // One step back, unless something has since taken the space.
    if (r.placed.length) return guide();
    undo = r;
    tell(`${name(r.cell)} went on the compost heap.`, Art.item(r.cell.c, r.cell.l), 'Undo', () => {
      if (!undo || s.cells[r.at]) return;
      s.cells[r.at] = r.cell; s.sun -= r.sun; undo = null;
      draw(() => animate(r.at, 'pop')); guide();
    });
  }

  function tapCell(i) {
    const c = s.cells[i];
    // Tap one thing, then tap where it should go: an easier alternative to dragging.
    if (selected >= 0 && selected !== i && (!c || G.canMerge(s, selected, i))) { if (drop(selected, i)) return; }
    if (c && c.gen) return tapSource(i);
    if (c && c.bottle) return openBottle(i);
    selected = c && !c.s ? (selected === i ? -1 : i) : -1;
    drawBoard();
    if (selected < 0 && !(c && c.s)) guide(); else describe(i);
  }

  function tapOrder(k) {
    const o = s.orders[k], from = $('orders').children[k].getBoundingClientRect();
    if (G.orderReady(s, o)) {
      const r = G.serve(s, o.id);
      selected = -1; undo = null;
      draw();
      sparks([from.left + from.width / 2, from.top + from.height / 2], 10); Sound.play('serve');
      const t = G.tasks(s)[s.done];
      return tell(t && s.sun >= t.cost ? `${G.PEOPLE[r.who].name} left ${r.sun} sunshine. You can now ${t.name[0].toLowerCase() + t.name.slice(1)}!` : `Thank you! ${G.PEOPLE[r.who].name} left ${r.sun} sunshine.`, Art.sun);
    }
    const list = o.wants.map(w => G.CHAINS[w.c].items[w.l - 1].toLowerCase()).join(' and ');
    selected = -1; drawBoard();
    tell(`${G.PEOPLE[o.who].name} would like: ${list}. Worth ${G.reward(o)} sunshine.`, Art.person(o.who), 'Ask again', () => {
      if (!s.orders.some(x => x.id === o.id)) return;
      G.swapOrder(s, o.id); draw(); tell('No trouble at all. Here is a different request.');
    });
  }

  function doJob() {
    if (!G.tasks(s)[s.done]) return goTo(nextCorner());
    const r = G.restore(s);
    if (r.type !== 'restore') return;
    selected = -1; undo = null;
    draw();
    Scene.show(s.done, G.tasks(s)); Scene.celebrate(r.task.id); Sound.play('restore'); guide();
    // Let the garden change before anyone speaks.
    const box = $('sceneBox').getBoundingClientRect();
    if (box.width / box.height > 1.9) $('scene').classList.add('big'); // small screens: show the whole garden
    admired = false;
    setTimeout(() => { admired = true; talk(r.task.who, G.PEOPLE[r.task.who].name, r.task.say, r.gift); }, calm.matches ? 1200 : 2400);
  }

  function talk(who, title, words, gift) {
    const d = $('talk');
    d.querySelector('.who').innerHTML = Art.person(who);
    d.querySelector('h2').textContent = title;
    d.querySelector('p').textContent = words + (gift ? ` (New on your board: ${G.CHAINS[gift].source.toLowerCase()}.)` : '');
    d.querySelector('.gift').innerHTML = gift ? Art.source(gift) : '';
    if (!d.open) d.showModal();
  }

  /* ---------- fingers, mouse and keyboard ---------- */
  function cellAt(x, y) {
    const r = $('board').getBoundingClientRect(), size = cells[0].getBoundingClientRect().width;
    const cx = Math.floor((x - r.left - 5) / size), cy = Math.floor((y - r.top - 5) / size);
    return cx >= 0 && cx < G.COLS && cy >= 0 && cy < G.ROWS ? cy * G.COLS + cx : -1;
  }
  function endDrag() {
    if (!drag) return;
    if (drag.ghost) drag.ghost.remove();
    cells.forEach(c => c.classList.remove('over', 'dragging'));
    drag = null;
  }
  $('board').addEventListener('pointerdown', e => {
    if (drag || (e.pointerType === 'mouse' && e.button)) return;
    const i = cellAt(e.clientX, e.clientY);
    if (i < 0) return;
    drag = { i, id: e.pointerId, x: e.clientX, y: e.clientY, ghost: null };
    try { $('board').setPointerCapture(e.pointerId); } catch (err) { /* fine without */ }
  });
  $('board').addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7 || !G.movable(s.cells[drag.i])) return;
      drag.ghost = document.createElement('div');
      drag.ghost.id = 'ghost'; drag.ghost.innerHTML = picture(s.cells[drag.i]);
      document.body.append(drag.ghost);
      cells[drag.i].classList.add('dragging');
    }
    const w = drag.ghost.offsetWidth;
    drag.ghost.style.transform = `translate(${e.clientX - w / 2}px,${e.clientY - w * .6}px)`;
    const o = cellAt(e.clientX, e.clientY);
    cells.forEach((c, k) => c.classList.toggle('over', k === o && o !== drag.i));
    idle = 0;
  });
  $('board').addEventListener('pointerup', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const from = drag.i, moved = !!drag.ghost, to = cellAt(e.clientX, e.clientY);
    endDrag();
    if (moved) { if (to >= 0 && to !== from) drop(from, to); } else if (to === from) tapCell(from);
  });
  $('board').addEventListener('pointercancel', endDrag);
  // Keyboard: arrows move between squares, Enter or Space taps.
  $('board').addEventListener('click', e => { if (e.detail === 0) { const i = cells.indexOf(e.target.closest('.cell')); if (i >= 0) tapCell(i); } });
  $('board').addEventListener('keydown', e => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], i = cells.indexOf(document.activeElement);
    if (!step || i < 0) return;
    e.preventDefault();
    const j = i + step;
    if (j < 0 || j >= G.SIZE || (Math.abs(step) === 1 && (i / 7 | 0) !== (j / 7 | 0))) return;
    cells[i].tabIndex = -1; cells[j].tabIndex = 0; cells[j].focus();
  });

  // After a quiet spell, two matching things gently swell.
  setInterval(() => {
    if (document.hidden || drag || document.querySelector('dialog[open]') || ++idle % 12) return;
    const h = G.hint(s);
    if (!h) return;
    h.forEach(i => cells[i].classList.add('hint'));
    setTimeout(() => h.forEach(i => cells[i].classList.remove('hint')), 3100);
  }, 1000);

  /* ---------- book and settings ---------- */
  function openBook() {
    $('chains').innerHTML = G.cornerOf(s).chains.map(c => {
      const chain = G.CHAINS[c];
      if (chain.from > s.done) return `<h3>${chain.name}</h3><p class="soft">You will find this after a few more jobs.</p>`;
      return `<h3>${chain.name}</h3><div class="row">` + chain.items.map((n, k) => {
        const known = (s.found[c] || 0) > k;
        return `<div class="${known ? '' : 'unknown'}"><span>${Art.item(c, k + 1)}</span>${known ? n : 'Not yet'}</div>`;
      }).join('') + '</div>';
    }).join('');
    $('book').showModal(); $('book').scrollTop = 0;
  }
  function applyPrefs() {
    document.body.classList.toggle('night', prefs.night);
    G.CORNERS.slice(1).forEach((c, k) => document.body.classList.toggle(c.id, corner === k + 1));
    document.querySelector('meta[name=theme-color]').content = prefs.night ? '#232b25' : '#e6efd8';
    Sound.set(prefs.sound);
    $('soundBox').checked = prefs.sound; $('nightBox').checked = prefs.night;
    write(PREFS, prefs);
  }
  const resetAgain = () => { $('againBtn').textContent = `Start the ${WORDS[corner].place} again`; $('againBtn').dataset.sure = ''; };
  $('bookBtn').onclick = openBook;
  function drawVisits() { // a way to each of the other corners that is open
    $('visits').replaceChildren(...G.CORNERS.map((c, k) => k).filter(k => k !== corner && isOpen(k)).map(k => {
      const b = document.createElement('button'), there = load(k);
      b.type = 'button'; b.textContent = `Visit the ${WORDS[k].place} (${there.done} of ${G.tasks(there).length} jobs done)`;
      b.onclick = () => { $('settings').close(); goTo(k); };
      return b;
    }));
  }
  $('setBtn').onclick = () => { resetAgain(); drawVisits(); $('settings').showModal(); };
  $('soundBox').onchange = e => { prefs.sound = e.target.checked; applyPrefs(); Sound.play('serve'); };
  $('nightBox').onchange = e => { prefs.night = e.target.checked; applyPrefs(); };
  $('againBtn').onclick = e => {
    if (!e.target.dataset.sure) { e.target.dataset.sure = '1'; e.target.textContent = `Sure? This clears your whole ${WORDS[corner].place}. Tap again to do it.`; return; }
    s = fresh(corner);
    selected = -1; undo = null; $('settings').close();
    draw(); Scene.show(0, G.tasks(s)); guide();
  };
  $('jobBtn').onclick = doJob;
  $('scene').onclick = () => $('scene').classList.toggle('big');
  $('talk').addEventListener('close', () => { if (admired) $('scene').classList.remove('big'); });
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
  document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d && d.id !== 'talk') d.close(); }));

  /* ---------- fitting the screen ---------- */
  function fit() {
    // Leave out the phone's own edges (the notch and the bar at the bottom).
    const pad = getComputedStyle($('game')), edges = parseFloat(pad.paddingTop) + parseFloat(pad.paddingBottom);
    const w = innerWidth, wide = w >= 820 && w >= innerHeight, h = innerHeight - edges + (wide ? 36 : 16);
    const size = wide ? Math.min((h - 36 - 84 - 46 - 16 - 10) / 8, (w * .5 - 40) / 7, 92)
      : Math.min((w - 26) / 7, (h - (innerHeight <= 600 ? 275 : innerHeight <= 720 ? 347 : 400)) / 8, 84); // matches the short-screen rules in style.css
    document.documentElement.style.setProperty('--cell', Math.max(34, Math.floor(size)) + 'px');
  }
  addEventListener('resize', fit);

  /* ---------- begin ---------- */
  $('sunPic').innerHTML = Art.sun;
  for (let i = 0; i < G.SIZE; i++) {
    const b = document.createElement('button');
    b.type = 'button'; b.tabIndex = i === 31 ? 0 : -1; b.dataset.key = '-';
    $('board').append(b); cells.push(b);
  }
  fit(); arrive();
  try { sessionStorage.removeItem('retry'); } catch (e) { /* nothing to clear */ }
})();
