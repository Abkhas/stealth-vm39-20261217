// Patience-bot proof: the bot reads the same shade forecast
// and NEXT MOVE timers the player sees. It walks tank to
// tank, waits in shadow while a cone crosses its next leg,
// takes the koi, banks $720 and leaves by the EXIT. If it
// can finish all 384 nights unseen, the nights are fair.
AQUA.botNight = function (levelNo) {
  AQUA.progress = AQUA.progress || { memory: {} };
  const level = AQUA.makeLevel(levelNo);
  const legs = [
    { x: 200, y: 520 }, { x: 360, y: 470 }, { x: 470, y: 350 },
    { x: level.koi.x, y: level.koi.y },
    { x: 660, y: 300 }, { x: 830, y: 320 },
    { x: level.exit.x + 30, y: level.exit.y + 75 }
  ];
  const dt = 0.1;
  let leg = 0, guard = 0;
  while (leg < legs.length && guard < 6000) {
    guard++;
    level.seconds += dt;
    AQUA.updateGuards(level, dt);
    const target = legs[leg];
    const d = AQUA.dist(level.hero, target);
    if (d < 10) {
      if (leg === 3) { AQUA.decide(level, 1); level.koi.taken = true; }
      leg++; continue;
    }
    // Wait in place while the next step would be seen and
    // suspicion is already warm; shadow always lets us move.
    const step = { x: level.hero.x + (target.x - level.hero.x) / d * 14,
                   y: level.hero.y + (target.y - level.hero.y) / d * 14 };
    const probe = { hero: step, tanks: level.tanks,
                    inkUntil: 0, shadePhase: level.shadePhase };
    // Candidate moves: toward the leg, into the tank-shadow,
    // wait, or step back. Take the unseen one closest to the
    // leg; shadow and cones both move, so patience wins.
    const centre = AQUA.shadeCentre(level, level.seconds) +
      (level.hero.y - 320) * 0.35;
    const candidates = [
      step,
      { x: level.hero.x + Math.sign(centre - level.hero.x) * 14,
        y: level.hero.y },
      { x: level.hero.x, y: level.hero.y },
      { x: level.hero.x - (target.x - level.hero.x) / d * 14,
        y: level.hero.y - (target.y - level.hero.y) / d * 14 },
      { x: level.hero.x, y: level.hero.y - 14 },
      { x: level.hero.x, y: level.hero.y + 14 }
    ];
    let best = null, bestScore = Infinity;
    for (const c of candidates) {
      const p = { hero: c, tanks: level.tanks, inkUntil: 0,
                  shadePhase: level.shadePhase };
      const exposed = level.guards.some(g =>
        AQUA.seesHero(p, g, level.seconds));
      const still = c.x === level.hero.x && c.y === level.hero.y;
      const score = AQUA.dist(c, target) + (exposed ? 10000 : 0) +
        (still ? 18 : 0) +
        (AQUA.inShade(level, c, level.seconds) ? -5 : 0);
      if (score < bestScore) { bestScore = score; best = c; }
    }
    level.hero.x = best.x; level.hero.y = best.y;
    AQUA.updateDetection(level, dt, level.seconds);
    if (level.peak >= 100) break;
  }
  return { ok: leg >= legs.length && level.peak < 100,
           peak: Math.round(level.peak * 10) / 10,
           seconds: Math.round(level.seconds) };
};
AQUA.botCampaign = function () {
  let ok = 0, peak = 0, slowest = 0;
  for (let n = 1; n <= 384; n++) {
    const r = AQUA.botNight(n);
    if (r.ok) ok++;
    peak = Math.max(peak, r.peak);
    slowest = Math.max(slowest, r.seconds);
  }
  return { ok, peak, slowest };
};
