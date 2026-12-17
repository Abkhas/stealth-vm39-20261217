// Guard movement: walk the dotted route, pause and turn at
// each numbered waypoint (turn time is per-guard and printed
// in the watch panel), investigate bubble lures, and walk
// remembered crossings 18% faster.
AQUA.updateGuard = function (level, g, dt) {
  if (level.lure && level.seconds < level.lure.until) {
    const want = AQUA.angleTo(g, level.lure);
    g.angle += AQUA.clamp(AQUA.angleDiff(want, g.angle),
      -dt * 2.2, dt * 2.2);
    g.state = 'lured';
    return;
  }
  if (g.wait > 0) {
    g.wait -= dt; g.state = 'turning';
    const target = g.route[g.wp % g.route.length];
    const want = AQUA.angleTo(g, target);
    g.angle += AQUA.clamp(AQUA.angleDiff(want, g.angle),
      -dt * (Math.PI / g.turnTime), dt * (Math.PI / g.turnTime));
    return;
  }
  g.state = g.suspicion > 55 ? 'wary' : 'patrol';
  const target = g.route[g.wp % g.route.length];
  const memoryBoost = (AQUA.progress && AQUA.progress.memory[g.name])
    ? 1.18 : 1;
  const speed = g.speed * memoryBoost * (g.state === 'wary' ? 0.55 : 1);
  const d = AQUA.dist(g, target);
  if (d < 8) {
    g.wp = (g.wp + 1) % g.route.length;
    g.wait = g.turnTime * 0.55;
    return;
  }
  const want = AQUA.angleTo(g, target);
  g.angle += AQUA.clamp(AQUA.angleDiff(want, g.angle), -dt * 3, dt * 3);
  g.x += Math.cos(g.angle) * speed * dt;
  g.y += Math.sin(g.angle) * speed * dt;
};
AQUA.updateGuards = function (level, dt) {
  for (const g of level.guards) AQUA.updateGuard(level, g, dt);
};
