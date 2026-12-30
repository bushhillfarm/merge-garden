/* Soft sounds, made in code. Always off until the player turns them on. */
(function () {
  'use strict';
  let ctx = null, on = false;
  const scale = [392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5];
  function note(freq, when, len, vol) {
    const t = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + .05);
  }
  const tunes = {
    merge: l => { note(scale[(l - 1) % 8], 0, .7, .07); note(scale[(l - 1) % 8] * 1.5, .06, .6, .03); },
    tap: () => note(330, 0, .18, .035),
    serve: () => [0, 2, 4].forEach((k, i) => note(scale[k], i * .1, .8, .05)),
    restore: () => [0, 2, 4, 5, 7].forEach((k, i) => note(scale[k], i * .16, 1.4, .05))
  };
  window.Sound = {
    set(v) {
      on = v;
      if (v) { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) { ctx = null; } }
    },
    play(name, l) { if (on && ctx) { if (ctx.state === 'suspended') ctx.resume(); tunes[name](l); } }
  };
})();
