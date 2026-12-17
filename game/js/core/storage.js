// Save: unlocked wing, medals, banked dollars, guard memory.
// Memory persists on purpose — VERA remembering your crossing
// next night is a priced system, not flavour.
AQUA.save = function () {
  try {
    localStorage.setItem('aquarium-after-dark', JSON.stringify({
      level: AQUA.progress.level, medals: AQUA.progress.medals,
      banked: AQUA.progress.banked, memory: AQUA.progress.memory,
      streak: AQUA.progress.streak
    }));
  } catch (e) { /* private mode: play on unsaved */ }
};
AQUA.load = function () {
  AQUA.progress = { level: 1, medals: 0, banked: 0, memory: {}, streak: 0 };
  try {
    const raw = localStorage.getItem('aquarium-after-dark');
    if (raw) Object.assign(AQUA.progress, JSON.parse(raw));
  } catch (e) { /* fresh night */ }
  return AQUA.progress;
};
