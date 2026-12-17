// Play scene: walk, hide in the swinging tank-shadow, take
// the golden koi, answer 1/2/3, leave by the EXIT. Seen is
// recoverable: EXIT seals 8 s, suspicion cools, try again.
AQUA.newNight = function (levelNo) {
  AQUA.level = AQUA.makeLevel(levelNo);
  AQUA.state = 'play';
  AQUA.banner = AQUA.level.bossNight ? AQUA.ledgerLine('boss') : '';
  AQUA.bannerUntil = AQUA.level.seconds + 3;
  return AQUA.level;
};
AQUA.updatePlay = function (dt) {
  const level = AQUA.level;
  level.seconds += dt;
  const pressed = AQUA.consumePressed();
  const move = AQUA.moveVector();
  const deciding = !level.decided && !level.koi.taken &&
    AQUA.dist(level.hero, level.koi) < 64;
  AQUA.deciding = deciding;
  if (deciding) {
    for (const n of [1, 2, 3]) {
      if (pressed[String(n)]) {
        const r = AQUA.decide(level, n);
        if (r && !r.stay) level.koi.taken = true;
        if (r) { AQUA.banner = r.line; AQUA.bannerUntil = level.seconds + 2.6; }
        if (n === 1) AQUA.sfx.bank();
      }
    }
  }
  for (const key of ['q', 'f', 'e']) {
    if (pressed[key]) {
      AQUA.banner = AQUA.useTool(level, key);
      AQUA.bannerUntil = level.seconds + 2.2;
    }
  }
  if (pressed.m) AQUA.audio.muted = !AQUA.audio.muted;
  if (move.moving && !deciding) {
    const speed = AQUA.heroSpeed(level, move.creep);
    const nx = level.hero.x + move.x * speed * dt;
    const ny = level.hero.y + move.y * speed * dt;
    const blocked = level.tanks.some(tk =>
      AQUA.inRect({ x: nx, y: ny }, tk, 4));
    if (!blocked) { level.hero.x = nx; level.hero.y = ny; }
    level.hero.x = AQUA.clamp(level.hero.x, 30, 1000);
    level.hero.y = AQUA.clamp(level.hero.y, 110, 580);
    level.hero.angle = Math.atan2(move.y, move.x);
  }
  AQUA.updateGuards(level, dt);
  const event = AQUA.updateDetection(level, dt, level.seconds);
  for (const g of level.guards) {
    g.peakSeen = Math.max(g.peakSeen || 0, g.suspicion);
  }
  if (event && event.type === 'seen') {
    AQUA.sealExit(level, 8);
    level.seenAt = level.seconds;
    AQUA.dropKoi(level);
    AQUA.banner = AQUA.ledgerLine('seen');
    AQUA.bannerUntil = level.seconds + 3;
    AQUA.sfx.seen();
  } else if (event && event.type === 'nearMiss') {
    AQUA.banner = AQUA.ledgerLine('nearMiss');
    AQUA.bannerUntil = level.seconds + 2.4;
    AQUA.sfx.nearMiss();
  }
  if (level.hero.hasKoi && AQUA.atExit(level) &&
      AQUA.exitSealedFor(level) <= 0) {
    AQUA.result = AQUA.finishNight(level);
    AQUA.state = 'results';
    AQUA.sfx.exit();
  }
};
AQUA.drawPlay = function (ctx) {
  const banner = AQUA.level.seconds < (AQUA.bannerUntil || 0)
    ? AQUA.banner : '';
  AQUA.drawScene(ctx, AQUA.level,
    { deciding: AQUA.deciding, banner: '' });
  if (banner && AQUA.state === 'play') {
    ctx.font = '700 20px system-ui, sans-serif';
    const w = Math.min(920, ctx.measureText(banner).width + 44);
    ctx.fillStyle = 'rgba(3,20,30,0.90)';
    ctx.beginPath(); ctx.roundRect(512 - w / 2, 548, w, 38, 19); ctx.fill();
    ctx.fillStyle = '#eafcff'; ctx.textAlign = 'center';
    ctx.fillText(banner, 512, 573);
  }
};
