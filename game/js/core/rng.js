// Seeded RNG: every wing of the aquarium is reproducible
// from its level number, so the bot proof and the player's
// night are the same building.
window.AQUA = window.AQUA || {};
AQUA.rng = function (seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return function () {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
};
AQUA.pick = function (rand, arr) {
  return arr[Math.floor(rand() * arr.length) % arr.length];
};
AQUA.range = function (rand, lo, hi) { return lo + rand() * (hi - lo); };
