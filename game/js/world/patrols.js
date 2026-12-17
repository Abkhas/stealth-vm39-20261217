// Patrol routes: dotted loops a player can learn. VERA
// crosses the koi court, TOMO walks the south tanks, SILAS
// guards the EXIT corridor. Waypoints are numbered on the
// floor so "VERA turns at 3" is a sentence you can say.
AQUA.patrolRoute = function (i, rand) {
  const base = [
    [{ x: 560, y: 320 }, { x: 700, y: 320 }, { x: 700, y: 500 },
     { x: 380, y: 500 }, { x: 380, y: 320 }],
    [{ x: 300, y: 520 }, { x: 620, y: 540 }, { x: 620, y: 300 },
     { x: 300, y: 300 }],
    [{ x: 760, y: 430 }, { x: 860, y: 430 }, { x: 860, y: 180 },
     { x: 760, y: 180 }]
  ][i];
  return base.map(p => ({
    x: p.x + AQUA.range(rand, -12, 12),
    y: p.y + AQUA.range(rand, -10, 10)
  }));
};
// Seconds until this guard next turns: the NEXT MOVE panel
// prints it, so waiting is a priced, readable decision.
AQUA.nextTurnIn = function (g) {
  const target = g.route[g.wp % g.route.length];
  const d = AQUA.dist(g, target);
  return Math.max(0.1, d / Math.max(1, g.speed));
};
