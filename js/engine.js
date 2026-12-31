/* Merge Garden: all the rules, no drawing. Works in the browser and in Node (for tests). */
(function (root) {
  'use strict';
  const COLS = 7, ROWS = 8, SIZE = COLS * ROWS;
  const OPEN = 0, TANGLED = 1, HIDDEN = 2;

  // Families of things to merge, four for each corner. `from` = how many of that corner's jobs must be done first.
  const CHAINS = {
    flower: { name: 'Flowers', source: 'Seed bag', from: 0,
      items: ['Seeds', 'Sprout', 'Seedling', 'Flower bud', 'Daisy', 'Tulips', 'Rose', 'Bouquet'] },
    shed: { name: 'Garden shed', source: 'Little shed', from: 2,
      items: ['Garden twine', 'Plant labels', 'Flowerpot', 'Trowel', 'Watering can', 'Flower trug', 'Wheelbarrow'] },
    wild: { name: 'Wildlife', source: 'Bird table', from: 5,
      items: ['Leaf', 'Ladybird', 'Snail', 'Butterfly', 'Bumblebee', 'Robin', 'Hedgehog'] },
    veg: { name: 'Kitchen garden', source: 'Cold frame', from: 8,
      items: ['Pea pod', 'Radish', 'Carrot', 'Strawberry', 'Tomato', 'Pumpkin', 'Harvest crate'] },

    shell: { name: 'Beachcombing', source: 'Bucket and spade', from: 0,
      items: ['Pebbles', 'Cockle shell', 'Whelk shell', 'Starfish', 'Ammonite', 'Pearl oyster', 'Coral', 'Treasure chest'] },
    treat: { name: 'Seaside treats', source: 'Ice cream cart', from: 2,
      items: ['Humbug', 'Stick of rock', 'Ice lolly', 'Ice cream', 'Candyfloss', 'Fish and chips', 'Knickerbocker glory'] },
    sea: { name: 'Sea life', source: 'Rock pool', from: 5,
      items: ['Seaweed', 'Shrimp', 'Crab', 'Little fish', 'Puffin', 'Octopus', 'Seal'] },
    sail: { name: 'Harbour', source: 'Lobster pot', from: 8,
      items: ['Cork float', 'Flag', 'Lifebuoy', 'Anchor', "Ship's wheel", 'Rowing boat', 'Sailing boat'] },

    toad: { name: 'Toadstools', source: 'Mossy log', from: 0,
      items: ['Moss', 'Button mushroom', 'Chanterelle', 'Red toadstool', 'Blue toadstool', 'Toadstool trio', 'Toadstool lamp', 'Toadstool cottage'] },
    nut: { name: 'Forest finds', source: 'Hollow stump', from: 2,
      items: ['Acorn', 'Conker', 'Pine cone', 'Hazelnuts', 'Jay feather', 'Foraging basket', 'Woodland wreath'] },
    forest: { name: 'Woodland animals', source: 'Bramble bush', from: 5,
      items: ['Caterpillar', 'Moth', 'Frog', 'Dormouse', 'Bat', 'Woodpecker', 'Fawn'] },
    camp: { name: 'Campfire treats', source: 'Picnic hamper', from: 8,
      items: ['Marshmallows', 'Toasted marshmallow', 'Toffee apple', 'Hot chocolate', 'Jacket potato', 'Blackberry pie', 'Bubbling stew'] },

    snow: { name: 'Snow and ice', source: 'Snowdrift', from: 0,
      items: ['Snowflake', 'Snowballs', 'Icicles', 'Ice skates', 'Sledge', 'Snowman', 'Snow globe', 'Ice palace'] },
    wool: { name: 'Woollens', source: 'Knitting basket', from: 2,
      items: ['Ball of wool', 'Woolly socks', 'Mittens', 'Bobble hat', 'Stripy scarf', 'Cosy jumper', 'Patchwork quilt'] },
    bake: { name: 'Winter treats', source: 'Little stove', from: 5,
      items: ['Gingerbread', 'Mince pie', 'Candy canes', 'Hot apple punch', 'Roast chestnuts', 'Yule log', 'Gingerbread house'] },
    toy: { name: 'Toys', source: 'Toy chest', from: 8,
      items: ['Wooden blocks', 'Spinning top', 'Toy drum', 'Teddy bear', 'Rocking horse', 'Toy train', "Dolls' house"] }
  };

  // The jobs in each corner, in order. Each one changes the picture.
  const GARDEN_JOBS = [
    { id: 'brambles', name: 'Clear the brambles', cost: 6, who: 'clover', say: 'Oh! There was a garden under there all along. I can smell lavender.' },
    { id: 'path', name: 'Sweep the path', cost: 14, who: 'barley', say: 'I knew there was a path. And look, the key to the little shed! It is yours now.' },
    { id: 'gate', name: 'Mend the gate', cost: 30, who: 'russet', say: 'No more squeaking. Now friends can come in properly.' },
    { id: 'border', name: 'Plant the flower border', cost: 50, who: 'pip', say: 'So many colours! I counted them twice, just to enjoy it again.' },
    { id: 'birdbath', name: 'Mend the bird bath', cost: 75, who: 'juniper', say: 'Splendid. Word is spreading in the hedgerow. I have brought you a bird table.' },
    { id: 'bench', name: 'Paint the bench', cost: 110, who: 'barley', say: 'A garden needs somewhere to do nothing at all. This will do nicely.' },
    { id: 'roses', name: 'Grow roses over the arch', cost: 145, who: 'clover', say: 'I walked through it four times. It is even better going the other way.' },
    { id: 'greenhouse', name: 'Mend the greenhouse', cost: 185, who: 'russet', say: 'Every pane in place. I found a cold frame too, so we can grow our supper.' },
    { id: 'vegbed', name: 'Dig the vegetable bed', cost: 230, who: 'pip', say: 'Is that lettuce for everyone? I only ask as a very small friend.' },
    { id: 'pond', name: 'Fill the pond', cost: 280, who: 'juniper', say: 'Still water, and the whole sky in it. Well done.' },
    { id: 'hive', name: 'Welcome the bees', cost: 330, who: 'barley', say: 'Listen to that hum. That is the sound of a happy garden.' },
    { id: 'lanterns', name: 'Hang the lanterns', cost: 400, who: 'clover', say: 'It is finished, and it is beautiful. But listen... beyond the gate. Is that the sea?' }
  ];
  const SEASIDE_JOBS = [
    { id: 'driftwood', name: 'Clear the driftwood', cost: 8, who: 'ottilie', say: 'Hello! I am Ottilie. I have not seen this much sand since I was a pup.' },
    { id: 'steps', name: 'Mend the wooden steps', cost: 18, who: 'barley', say: 'Solid as an oak. And look what I found at the top: an old ice cream cart!' },
    { id: 'huts', name: 'Paint the beach huts', cost: 38, who: 'pip', say: 'One for each of us, and a spare for hats.' },
    { id: 'chairs', name: 'Put out the deckchairs', cost: 65, who: 'bosun', say: 'Bosun, at your service. I shall guard the sandwiches. From everyone but me.' },
    { id: 'rockpool', name: 'Clear the rock pool', cost: 95, who: 'ottilie', say: 'Shh, look closely. Everyone is coming home, even the shy ones.' },
    { id: 'boat', name: 'Paint the old boat', cost: 135, who: 'clover', say: 'I have named her Buttercup. She says she likes it.' },
    { id: 'kiosk', name: 'Open the tea kiosk', cost: 180, who: 'barley', say: 'Tea, a bun and a sea view. I may never go home.' },
    { id: 'pier', name: 'Mend the pier', cost: 230, who: 'bosun', say: 'Shipshape! There was a lobster pot tied underneath, full of harbour treasures.' },
    { id: 'castle', name: 'Build a sandcastle', cost: 300, who: 'pip', say: 'It has a mouse-sized door. That was not an accident.' },
    { id: 'dunes', name: 'Plant the dunes', cost: 380, who: 'clover', say: 'Sea pinks and poppies. The bees have followed us all the way here.' },
    { id: 'sails', name: 'Welcome the sailing boats', cost: 470, who: 'ottilie', say: 'Here they come, round the point! They can see we are open again.' },
    { id: 'light', name: 'Light the lighthouse', cost: 580, who: 'bosun', say: 'There. Now anyone who is lost can find us. But look where the beam falls: is that a path into the woods?' }
  ];

  const WOODLAND_JOBS = [
    { id: 'branches', name: 'Clear the fallen branches', cost: 9, who: 'tansy', say: 'Oh, hello! I am Tansy. I knew there was a glade in here. I left some acorns in it.' },
    { id: 'stream', name: 'Clear the stream', cost: 20, who: 'russet', say: 'Listen, it is chattering again. And there was a hollow stump on the bank, full of treasures.' },
    { id: 'stones', name: 'Lay the stepping stones', cost: 43, who: 'clover', say: 'Hop, hop, hop, hop! I may need to go back and check them all again.' },
    { id: 'bluebells', name: 'Plant the bluebells', cost: 74, who: 'juniper', say: 'A whole sea of blue, and not a drop of water in it. Splendid.' },
    { id: 'ring', name: 'Wake the toadstool ring', cost: 108, who: 'burdock', say: 'Burdock is the name. I was asleep in the middle. Lovely spot. There is a bramble bush, if you are peckish.' },
    { id: 'swing', name: 'Hang the rope swing', cost: 154, who: 'tansy', say: 'Higher! Higher! No, that is quite high enough, thank you.' },
    { id: 'doors', name: 'Paint the little doors', cost: 205, who: 'clover', say: 'Somebody very small has already put out a doormat.' },
    { id: 'campfire', name: 'Build the campfire', cost: 262, who: 'russet', say: 'Warm paws at last. I brought a picnic hamper, and I have only opened it twice.' },
    { id: 'tent', name: 'Put up the tent', cost: 342, who: 'burdock', say: 'I was very careful with my prickles. There is only one hole, and it is good for looking at stars.' },
    { id: 'treehouse', name: 'Mend the treehouse', cost: 433, who: 'juniper', say: 'A proper roof, a round window and a view of everything. I may move in.' },
    { id: 'deer', name: 'Welcome the deer', cost: 536, who: 'tansy', say: 'Shh. Stand very still. They have come to see what you made.' },
    { id: 'lights', name: 'Light the lanterns', cost: 660, who: 'clover', say: 'A whole wood full of stars. Oh! Something cold just landed on my nose. Is that snow, over the hill?' }
  ];

  const VILLAGE_JOBS = [
    { id: 'drifts', name: 'Clear the snowdrifts', cost: 10, who: 'holly', say: 'Hello! I am Holly. There is a whole village under here. I have been standing on somebody\'s roof.' },
    { id: 'lane', name: 'Sweep the lane', cost: 23, who: 'barley', say: 'I do like a well-swept lane. Somebody left a knitting basket on the step. My ears are saved.' },
    { id: 'lamps', name: 'Mend the street lamps', cost: 49, who: 'pip', say: 'Now I can see my paws. All four of them. I had been wondering.' },
    { id: 'cottages', name: 'Paint the cottages', cost: 84, who: 'clover', say: 'Red, blue, yellow and green! They look good enough to eat.' },
    { id: 'bakery', name: 'Open the bakery', cost: 123, who: 'pocket', say: 'Pocket the penguin, how do you do. I followed the smell. There is a little stove for us, too!' },
    { id: 'pond', name: 'Clear the skating pond', cost: 175, who: 'pocket', say: 'Watch this! Nobody watch that last bit.' },
    { id: 'snowman', name: 'Build a snowman', cost: 233, who: 'pip', say: 'I did the buttons. I also ate one of the buttons. It was a raisin.' },
    { id: 'toyshop', name: 'Mend the toyshop', cost: 297, who: 'holly', say: 'The bell still rings! And there was a toy chest in the attic, waiting for somebody to play.' },
    { id: 'market', name: 'Set up the market', cost: 388, who: 'barley', say: 'Hot chestnuts, warm mittens and nobody in a hurry. My kind of market.' },
    { id: 'sleigh', name: 'Polish the sleigh', cost: 491, who: 'holly', say: 'Room for everyone. I will pull, if somebody else will do the singing.' },
    { id: 'tree', name: 'Decorate the big tree', cost: 608, who: 'clover', say: 'Pip rode all the way up on Holly to put the star on. It is only a little bit crooked.' },
    { id: 'lights', name: 'Light up the village', cost: 748, who: 'pocket', say: 'Ooh! Even the sky has come out to look. Happy winter, everyone.' }
  ];

  const PEOPLE = {
    clover: { name: 'Clover' }, barley: { name: 'Barley' }, russet: { name: 'Russet' },
    pip: { name: 'Pip' }, juniper: { name: 'Juniper' }, ottilie: { name: 'Ottilie' }, bosun: { name: 'Bosun' },
    tansy: { name: 'Tansy' }, burdock: { name: 'Burdock' },
    holly: { name: 'Holly' }, pocket: { name: 'Pocket' }
  };

  // Starting boards. .. = empty, ** = the first source, lower case = tangled and visible, upper case = hidden.
  // The letter is the family (see `letters`) and the number is the item's level.
  const CORNERS = [
    { id: 'garden', name: 'Garden', chains: ['flower', 'shed', 'wild', 'veg'], tasks: GARDEN_JOBS, bottles: false,
      people: ['clover', 'barley', 'russet', 'pip', 'juniper'], letters: { f: 'flower', t: 'shed' }, start: [
        'T5 F5 T4 F4 T4 F5 T5',
        'F4 T3 F3 T2 F3 T3 F4',
        'T3 F3 f2 f1 f2 F3 T3',
        'T2 f2 .. .. .. f2 T2',
        'F3 f1 .. ** .. f1 F3',
        'T2 F3 f2 .. f2 F3 T2',
        'F4 T3 F2 T1 F2 T3 F4',
        'T5 F4 T4 F3 T4 F4 T5'] },
    { id: 'seaside', name: 'Seaside', chains: ['shell', 'treat', 'sea', 'sail'], tasks: SEASIDE_JOBS, bottles: true,
      people: ['clover', 'barley', 'pip', 'ottilie', 'bosun'], letters: { s: 'shell', t: 'treat' }, start: [
        'T5 S5 T4 S5 T4 S5 T5',
        'S4 T3 S4 T3 S4 T3 S4',
        'T3 S3 T2 S3 T2 S3 T3',
        'S3 s2 s1 s2 s1 s2 S3',
        's2 .. .. .. .. .. s2',
        's1 .. .. ** .. .. s1',
        'S3 s2 .. .. .. s2 S3',
        'T4 T2 s2 s1 s2 T2 T4'] },
    { id: 'woodland', name: 'Woodland', chains: ['toad', 'nut', 'forest', 'camp'], tasks: WOODLAND_JOBS, bottles: true,
      people: ['clover', 'russet', 'juniper', 'tansy', 'burdock'], letters: { m: 'toad', n: 'nut' }, start: [
        'N5 M5 N4 M4 N4 M5 N5',
        'M4 N3 M3 m2 M3 N3 M4',
        'N3 M3 m2 m1 m2 M3 N3',
        'M3 m2 .. .. .. m2 M3',
        'm2 m1 .. ** .. m1 m2',
        'M3 m2 .. .. .. m2 M3',
        'N4 M3 m2 m1 m2 M3 N4',
        'N5 M4 N3 N2 N3 M4 N5'] },
    { id: 'village', name: 'Snowy village', chains: ['snow', 'wool', 'bake', 'toy'], tasks: VILLAGE_JOBS, bottles: true,
      people: ['clover', 'barley', 'pip', 'holly', 'pocket'], letters: { s: 'snow', w: 'wool' }, start: [
        'W5 S5 W4 S5 W4 S5 W5',
        'S4 W3 S4 S3 S4 W3 S4',
        'W3 S3 s2 S3 s2 S3 W3',
        'S3 s2 s1 .. s1 s2 S3',
        's2 s1 .. ** .. s1 s2',
        'S3 .. .. .. .. .. S3',
        'W4 s2 s1 s2 s1 s2 W4',
        'W5 S4 W2 S3 W2 S4 W5'] }
  ];
  const cornerOf = s => CORNERS[s.corner || 0]; // gardens saved before the seaside existed have no `corner`
  const tasks = s => cornerOf(s).tasks;
  const BOTTLE_EVERY = 14; // merges between bottles

  function rand(s) { // repeatable random numbers, kept inside the saved game
    s.rng = (s.rng + 0x6D2B79F5) >>> 0;
    let t = s.rng;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const pick = (s, list) => list[Math.floor(rand(s) * list.length)];

  function create(seed, corner) {
    const k = CORNERS[corner || 0], first = k.chains[0];
    const s = { v: 1, corner: corner || 0, tide: 0, rng: (seed || 1) >>> 0, cells: [], sun: 0, done: 0, orders: [], nextId: 1,
      waiting: [], found: { [first]: 1 }, served: 0, taps: 0, merges: 0 };
    k.start.join(' ').split(' ').forEach(code => {
      if (code === '..') return s.cells.push(null);
      if (code === '**') return s.cells.push({ gen: first });
      const c = k.letters[code[0].toLowerCase()];
      s.cells.push({ c, l: +code[1], s: code[0] === code[0].toLowerCase() ? TANGLED : HIDDEN });
    });
    fillOrders(s);
    return s;
  }

  const top = c => CHAINS[c].items.length;
  const free = cell => !!cell && !!cell.c && !cell.s;
  const movable = cell => !!cell && !cell.s;
  const chainsOpen = s => cornerOf(s).chains.filter(c => CHAINS[c].from <= s.done);
  const neighbours = i => {
    const x = i % COLS, y = (i / COLS) | 0, out = [];
    if (y > 0) out.push(i - COLS);
    if (y < ROWS - 1) out.push(i + COLS);
    if (x > 0) out.push(i - 1);
    if (x < COLS - 1) out.push(i + 1);
    return out;
  };

  function canMerge(s, a, b) {
    const p = s.cells[a], q = s.cells[b];
    return a !== b && free(p) && !!q && !!q.c && q.s !== HIDDEN &&
      p.c === q.c && p.l === q.l && p.l < top(p.c);
  }

  // Drag from one square to another. Returns what happened.
  function move(s, a, b) {
    const p = s.cells[a], q = s.cells[b];
    if (a === b || !movable(p)) return { type: 'none' };
    if (canMerge(s, a, b)) {
      s.cells[a] = null;
      s.cells[b] = { c: p.c, l: p.l + 1, s: OPEN };
      s.merges++;
      const isNew = (s.found[p.c] || 0) < p.l + 1;
      if (isNew) s.found[p.c] = p.l + 1;
      const revealed = neighbours(b).filter(i => s.cells[i] && s.cells[i].s === HIDDEN);
      revealed.forEach(i => { s.cells[i].s = TANGLED; });
      placeWaiting(s);
      return { type: 'merge', bottle: washUp(s), at: b, freed: q.s === TANGLED, revealed, isNew, c: p.c, l: p.l + 1 };
    }
    if (!q) { s.cells[b] = p; s.cells[a] = null; return { type: 'move', at: b }; }
    if (movable(q)) { s.cells[b] = p; s.cells[a] = q; return { type: 'swap', at: b }; }
    return { type: 'none', tangled: true };
  }

  // In some corners a little gift (a bottle by the sea, a jar of fireflies in the wood, a parcel in the snow) turns up now and then, one at a time and only where there is plenty of room.
  function washUp(s) {
    if (!cornerOf(s).bottles) return -1;
    s.tide = (s.tide || 0) + 1;
    const empty = s.cells.map((c, i) => c ? -1 : i).filter(i => i >= 0);
    if (s.tide < BOTTLE_EVERY || empty.length < 4 || s.cells.some(c => c && c.bottle)) return -1;
    s.tide = 0;
    const at = pick(s, empty);
    s.bottles = (s.bottles || 0) + 1; // so the messages come round in turn
    s.cells[at] = { bottle: s.bottles };
    return at;
  }

  // Inside is something two steps short of what a visitor is waiting for.
  function openBottle(s, i) {
    const cell = s.cells[i];
    if (!cell || !cell.bottle) return { type: 'none' };
    const missing = s.orders.flatMap(o => { const m = matchOrder(s, o); return o.wants.filter((w, k) => m[k] === null); });
    const w = missing.length ? pick(s, missing) : { c: cornerOf(s).chains[0], l: 3 };
    const l = Math.max(1, w.l - 2);
    s.cells[i] = { c: w.c, l, s: OPEN };
    s.found[w.c] = Math.max(s.found[w.c] || 0, l);
    return { type: 'open', at: i, c: w.c, l, note: cell.bottle };
  }

  // The nearest empty square to a given square, or -1.
  function emptyNear(s, i) {
    const x = i % COLS, y = (i / COLS) | 0;
    let best = -1, bd = 1e9;
    s.cells.forEach((cell, j) => {
      if (cell) return;
      const d = Math.hypot((j % COLS) - x, ((j / COLS) | 0) - y);
      if (d < bd - 1e-9) { bd = d; best = j; }
    });
    return best;
  }

  // As the garden recovers, the sources give better things, so later requests don't become a slog.
  function odds(s) {
    if (s.done >= 9) return [0.25, 0.35, 0.28, 0.12];
    if (s.done >= 6) return [0.4, 0.38, 0.22];
    if (s.done >= 3) return [0.6, 0.4];
    return [0.82, 0.18];
  }

  function produce(s, i) {
    const g = s.cells[i];
    if (!g || !g.gen) return { type: 'none' };
    const at = emptyNear(s, i);
    if (at < 0) return { type: 'full' };
    let r = rand(s), l = 1;
    for (const p of odds(s)) { if (r < p) break; r -= p; l++; }
    l = Math.min(l, odds(s).length);
    s.cells[at] = { c: g.gen, l, s: OPEN };
    s.found[g.gen] = Math.max(s.found[g.gen] || 0, l);
    s.taps++;
    return { type: 'produce', at, from: i, c: g.gen, l };
  }

  const worth = l => Math.pow(2, l - 1);
  const reward = o => o.wants.reduce((t, w) => t + worth(w.l) + 1, 0);

  // The hardest thing visitors may ask for. A new family starts gently.
  function hardest(s, c) {
    return Math.min(top(c), 3 + Math.floor((s.done - CHAINS[c].from + 1) / 2));
  }

  function newOrder(s) {
    const busy = s.orders.map(o => o.who);
    const who = pick(s, cornerOf(s).people.filter(p => !busy.includes(p)));
    const scripted = [2, 3, 4].map(l => [[cornerOf(s).chains[0], l]])[s.nextId - 1];
    let wants;
    if (scripted) wants = scripted.map(([c, l]) => ({ c, l }));
    else {
      const open = chainsOpen(s), n = s.done < 2 ? 1 : rand(s) < 0.45 ? 1 : 2;
      wants = [];
      for (let k = 0; k < n; k++) {
        const left = open.filter(c => !wants.some(w => w.c === c));
        const c = pick(s, left.length ? left : open), h = hardest(s, c);
        wants.push({ c, l: Math.max(2, h - Math.floor(rand(s) * 3)) });
      }
      if (n === 2 && wants[0].c === wants[1].c && wants[0].l === wants[1].l) wants.pop();
    }
    return { id: s.nextId++, who, wants };
  }
  function fillOrders(s) { while (s.orders.length < 3) s.orders.push(newOrder(s)); }

  // Which squares would be used to fill an order: null for anything missing.
  function matchOrder(s, o) {
    const used = [];
    return o.wants.map(w => {
      const i = s.cells.findIndex((c, j) => free(c) && c.c === w.c && c.l === w.l && !used.includes(j));
      if (i < 0) return null;
      used.push(i);
      return i;
    });
  }
  const orderReady = (s, o) => matchOrder(s, o).every(i => i !== null);

  function serve(s, id) {
    const k = s.orders.findIndex(o => o.id === id), o = s.orders[k];
    if (!o) return { type: 'none' };
    const use = matchOrder(s, o);
    if (use.includes(null)) return { type: 'none' };
    use.forEach(i => { s.cells[i] = null; });
    const sun = reward(o);
    s.sun += sun; s.served++;
    s.orders.splice(k, 1);
    s.orders.splice(k, 0, newOrder(s));
    placeWaiting(s);
    return { type: 'serve', sun, use, who: o.who };
  }

  function swapOrder(s, id) { // free: nobody minds
    const k = s.orders.findIndex(o => o.id === id);
    if (k < 0) return;
    const old = JSON.stringify(s.orders[k].wants);
    let o, tries = 0;
    do { o = newOrder(s); } while (JSON.stringify(o.wants) === old && ++tries < 12);
    s.orders[k] = o;
  }

  function placeWaiting(s) {
    const placed = [];
    while (s.waiting.length) {
      const at = emptyNear(s, 31);
      if (at < 0) break;
      s.cells[at] = { gen: s.waiting.shift() };
      placed.push(at);
    }
    return placed;
  }

  function restore(s) {
    const t = tasks(s)[s.done];
    if (!t || s.sun < t.cost) return { type: 'none' };
    s.sun -= t.cost; s.done++;
    const gift = cornerOf(s).chains.find(c => CHAINS[c].from === s.done);
    if (gift) { s.waiting.push(gift); placeWaiting(s); }
    return { type: 'restore', task: t, gift };
  }

  function compost(s, i) {
    const cell = s.cells[i];
    if (!free(cell)) return { type: 'none' };
    s.cells[i] = null;
    const sun = Math.floor(worth(cell.l) / 4);
    s.sun += sun;
    const waitingBefore = s.waiting.slice();
    const placed = placeWaiting(s);
    return { type: 'compost', at: i, cell, sun, waitingBefore, placed };
  }

  // A pair that could be merged now (for hints). Freeing tangled things comes first.
  function hint(s) {
    let plain = null;
    for (let a = 0; a < SIZE; a++) for (let b = 0; b < SIZE; b++) {
      if (!canMerge(s, a, b)) continue;
      if (s.cells[b].s === TANGLED) return [a, b];
      plain = plain || [a, b];
    }
    return plain;
  }

  // Is a saved game safe to load?
  function valid(s) {
    if (!s || !CORNERS[s.corner || 0]) return false;
    const ours = c => cornerOf(s).chains.includes(c);
    return s.v === 1 && Array.isArray(s.cells) && s.cells.length === SIZE &&
      Array.isArray(s.orders) && Array.isArray(s.waiting) && !!s.found &&
      Number.isFinite(s.sun) && Number.isFinite(s.rng) && s.done >= 0 && s.done <= tasks(s).length &&
      s.cells.every(c => !c || (c.bottle ? true : c.gen ? ours(c.gen) : ours(c.c) && c.l >= 1 && c.l <= top(c.c)));
  }

  root.Garden = { COLS, ROWS, SIZE, OPEN, TANGLED, HIDDEN, CHAINS, CORNERS, PEOPLE, cornerOf, tasks, openBottle, create, move, canMerge,
    produce, serve, swapOrder, restore, compost, hint, valid, matchOrder, orderReady, reward, free, movable,
    chainsOpen, top, worth, odds };
  if (typeof module !== 'undefined') module.exports = root.Garden;
})(typeof window !== 'undefined' ? window : globalThis);
