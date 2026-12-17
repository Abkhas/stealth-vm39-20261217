// Spending tools mid-night. Each press is priced on the
// footer (Q lure -$25, F ink -$90, E dash -$40) and the
// ledger remembers what the night cost you.
AQUA.useTool = function (level, key) {
  const tool = AQUA.TOOLS.find(t => t.key === key);
  if (!tool) return null;
  level.spent += tool.cost;
  if (key === 'q') {
    level.lure = { x: level.hero.x + 130, y: level.hero.y - 90,
                   until: level.seconds + 3 };
    AQUA.sfx.bubble();
    return AQUA.ledgerLine('lure');
  }
  if (key === 'f') {
    level.inkUntil = level.seconds + 6;
    return AQUA.ledgerLine('ink');
  }
  if (key === 'e') {
    level.dashUntil = level.seconds + 0.45;
    for (const g of level.guards) {
      if (AQUA.dist(g, level.hero) < 260) g.suspicion += 6;
    }
    return AQUA.ledgerLine('dash');
  }
  return null;
};
AQUA.heroSpeed = function (level, creep) {
  if (level.dashUntil && level.seconds < level.dashUntil) return 330;
  return creep ? 82 : 168;
};
