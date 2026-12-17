// Tiny WebAudio: bubble blips, a soft alarm swell, the EXIT
// door chime. No assets, everything synthesised, mutable.
AQUA.audio = { ctx: null, muted: false };
AQUA.tone = function (freq, dur, type, gain) {
  if (AQUA.audio.muted) return;
  try {
    AQUA.audio.ctx = AQUA.audio.ctx ||
      new (window.AudioContext || window.webkitAudioContext)();
    const ctx = AQUA.audio.ctx, o = ctx.createOscillator(),
          g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch (e) { /* silent aquarium is fine */ }
};
AQUA.sfx = {
  bubble: () => AQUA.tone(620 + Math.random() * 240, 0.12, 'sine', 0.03),
  nearMiss: () => AQUA.tone(880, 0.18, 'triangle', 0.06),
  seen: () => { AQUA.tone(196, 0.5, 'sawtooth', 0.07);
                AQUA.tone(147, 0.6, 'sawtooth', 0.05); },
  bank: () => { AQUA.tone(523, 0.15); setTimeout(() => AQUA.tone(784, 0.25), 120); },
  exit: () => AQUA.tone(1046, 0.35, 'triangle', 0.06)
};
