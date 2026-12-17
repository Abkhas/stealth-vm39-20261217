// Night scoring: dollars banked minus tools spent, medals
// by the three tests, streak for consecutive unseen nights.
AQUA.finishNight = function (level) {
  const value = AQUA.nightValue(level);
  const stats = { peak: level.peak, banked: value,
                  seconds: level.seconds };
  const medals = AQUA.medalsFor(stats);
  AQUA.progress.banked += Math.max(0, value);
  AQUA.progress.medals += medals.length;
  AQUA.progress.streak = level.peak < 40
    ? AQUA.progress.streak + 1 : 0;
  if (level.levelNo >= AQUA.progress.level) {
    AQUA.progress.level = Math.min(384, level.levelNo + 1);
  }
  const remembered = AQUA.recordMemory(level);
  AQUA.save();
  return { value, medals, stats, remembered,
           line: level.hero.carrying
             ? AQUA.ledgerLine('carried') : AQUA.ledgerLine('banked') };
};
