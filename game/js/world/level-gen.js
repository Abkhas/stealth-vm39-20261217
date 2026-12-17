// Level generation: one aquarium hall, sparse by design.
// A handful of big tanks, one golden koi, one glowing EXIT
// door on the right wall, three named keepers. The floor
// must read in two seconds — that is a gameplay rule here.
AQUA.W = 1024; AQUA.H = 640;
AQUA.makeLevel = function (levelNo) {
  const rand = AQUA.rng(levelNo * 7919 + 17);
  const wing = AQUA.WINGS[Math.floor((levelNo - 1) / 16) % 24];
  const night = ((levelNo - 1) % 16) + 1;
  const bossNight = night === 16;
  // Big tanks, hand-placed slots with seeded jitter: cover
  // you can plan around, never a maze of crumbs.
  const slots = [
    { x: 120, y: 150, w: 190, h: 110 }, { x: 400, y: 120, w: 210, h: 120 },
    { x: 150, y: 360, w: 200, h: 115 }, { x: 450, y: 380, w: 190, h: 110 },
    { x: 690, y: 150, w: 150, h: 105 }
  ];
  const tanks = slots.map((s, i) => ({
    x: s.x + AQUA.range(rand, -14, 14), y: s.y + AQUA.range(rand, -10, 10),
    w: s.w, h: s.h, kind: AQUA.COVER_KINDS[(levelNo + i * 5) % 24],
    fish: 3 + Math.floor(rand() * 4), seed: rand() * 100
  }));
  const guards = AQUA.GUARDS.map((g, i) => {
    const kind = bossNight && i === 2
      ? AQUA.GUARD_KINDS[13] : AQUA.GUARD_KINDS[i];
    return {
      name: g.name, trait: g.trait, kind,
      x: [560, 300, 760][i], y: [320, 520, 430][i],
      angle: [Math.PI, -Math.PI / 2, Math.PI][i],
      speed: g.speed * (1 + night * 0.012),
      cone: kind.cone, turnTime: kind.turn,
      suspicion: 0, state: 'patrol', wait: 0, wp: 0,
      route: AQUA.patrolRoute(i, rand)
    };
  });
  return {
    levelNo, wing, night, bossNight, tanks, guards,
    hero: { x: 70, y: 540, angle: 0, hasKoi: false, carrying: false },
    koi: { x: 505, y: 300, taken: false },
    exit: { x: 928, y: 250, w: 76, h: 150 },
    shadePhase: rand() * Math.PI * 2,
    alarm: 0, seconds: 0, peak: 0, spent: 0, decided: false
  };
};
