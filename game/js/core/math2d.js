// Small 2D helpers shared by patrols, cones and the bot.
AQUA.clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
AQUA.dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
AQUA.angleTo = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
AQUA.angleDiff = function (a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
};
AQUA.lerp = (a, b, t) => a + (b - a) * t;
// Segment vs rectangle: a tank wall blocks a sight line.
AQUA.segHitsRect = function (p, q, r) {
  const steps = 24;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = AQUA.lerp(p.x, q.x, t), y = AQUA.lerp(p.y, q.y, t);
    if (x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h) return true;
  }
  return false;
};
AQUA.inRect = (p, r, pad) => {
  const m = pad || 0;
  return p.x > r.x - m && p.x < r.x + r.w + m &&
         p.y > r.y - m && p.y < r.y + r.h + m;
};
