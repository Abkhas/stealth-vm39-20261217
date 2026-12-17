// The EXIT: one door, right wall, green, huge, always drawn
// last and always labelled. Being seen seals it for 8 s —
// recoverable, never instant fail — and the seal countdown
// is printed on the door itself.
AQUA.exitSealedFor = function (level) {
  return Math.max(0, (level.exitSealedUntil || 0) - level.seconds);
};
AQUA.atExit = function (level) {
  return AQUA.inRect(level.hero, level.exit, 6);
};
AQUA.sealExit = function (level, seconds) {
  level.exitSealedUntil = level.seconds + (seconds || 8);
};
AQUA.exitLabel = function (level) {
  const sealed = AQUA.exitSealedFor(level);
  return sealed > 0 ? 'EXIT SEALED ' + sealed.toFixed(0) + 's' : 'EXIT';
};
