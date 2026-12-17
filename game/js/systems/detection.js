// Detection: solid red cone = seen. Suspicion is a number
// per guard, not a switch: it climbs in the cone, cools in
// shade, and only at 100% are you seen (EXIT seals 8 s,
// you drop the koi if carrying, nobody insta-fails).
AQUA.CONE_HALF_ANGLE = 0.42;
AQUA.seesHero = function (level, g, t) {
  const hero = level.hero;
  if (level.inkUntil && t < level.inkUntil) return false;
  if (AQUA.inShade(level, hero, t)) return false;
  const d = AQUA.dist(g, hero);
  if (d > g.cone) return false;
  const diff = Math.abs(AQUA.angleDiff(AQUA.angleTo(g, hero), g.angle));
  if (diff > AQUA.CONE_HALF_ANGLE) return false;
  for (const tank of level.tanks) {
    if (tank.kind.tall && AQUA.segHitsRect(g, hero, tank)) return false;
  }
  return true;
};
AQUA.updateDetection = function (level, dt, t) {
  let event = null;
  for (const g of level.guards) {
    const seen = AQUA.seesHero(level, g, t);
    if (seen) {
      const closeness = 1 - AQUA.dist(g, level.hero) / g.cone;
      g.suspicion += dt * (26 + 60 * closeness) *
        (level.hero.carrying ? 1.25 : 1);
    } else {
      const cooling = AQUA.inShade(level, level.hero, t) ? 22 : 9;
      g.suspicion -= dt * cooling;
    }
    g.suspicion = AQUA.clamp(g.suspicion, 0, 100);
    level.peak = Math.max(level.peak, g.suspicion);
    if (g.suspicion >= 100 && !level.justSeen) {
      level.justSeen = true; event = { type: 'seen', guard: g };
      g.suspicion = 55;
    }
    if (g.suspicion > 60 && g.suspicion < 100 && !g.nearMissed) {
      g.nearMissed = true; event = event || { type: 'nearMiss', guard: g };
    }
    if (g.suspicion < 30) g.nearMissed = false;
  }
  if (level.justSeen && level.seconds > (level.seenAt || 0) + 2) {
    level.justSeen = false;
  }
  return event;
};
