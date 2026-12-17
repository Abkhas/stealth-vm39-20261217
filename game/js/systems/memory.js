// Guard memory across nights: a near miss above 60% marks
// that guard. Tomorrow she walks her route 18% faster and
// the watch panel says REMEMBERS next to her name. Paying
// for a clean night is how you buy her forgetfulness.
AQUA.recordMemory = function (level) {
  const marked = [];
  for (const g of level.guards) {
    if ((g.peakSeen || g.suspicion) > 60) {
      AQUA.progress.memory[g.name] = true;
      marked.push(g.name);
    }
  }
  return marked;
};
AQUA.memoryLabel = function (g) {
  return (AQUA.progress && AQUA.progress.memory[g.name])
    ? 'REMEMBERS +18%' : g.trait;
};
