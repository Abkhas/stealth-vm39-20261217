// The one decision, printed huge: at the golden koi you
// choose. 1 BANK $720 and walk to the EXIT safe. 2 CARRY
// x1.75 = $1,260: alarm +12%, guards notice you 25% faster,
// seen while carrying drops it all. 3 INK VEIL -$90.
AQUA.decide = function (level, choice) {
  if (level.decided) return null;
  if (choice === 1) {
    level.decided = true; level.hero.hasKoi = true;
    level.hero.carrying = false;
    return { line: AQUA.ledgerLine('banked'), value: AQUA.BANK_VALUE };
  }
  if (choice === 2) {
    level.decided = true; level.hero.hasKoi = true;
    level.hero.carrying = true; level.alarm += 12;
    return { line: AQUA.ledgerLine('carried'), value: AQUA.CARRY_VALUE };
  }
  if (choice === 3) {
    level.spent += 90;
    level.inkUntil = level.seconds + 6;
    return { line: AQUA.ledgerLine('ink'), value: -90, stay: true };
  }
  return null;
};
AQUA.dropKoi = function (level) {
  if (level.hero.carrying) {
    level.hero.hasKoi = false; level.hero.carrying = false;
    level.decided = false; level.koi.taken = false;
    level.koi.x = level.hero.x; level.koi.y = level.hero.y;
  }
};
AQUA.nightValue = function (level) {
  if (!level.hero.hasKoi) return -level.spent;
  const base = level.hero.carrying ? AQUA.CARRY_VALUE : AQUA.BANK_VALUE;
  return base - level.spent;
};
