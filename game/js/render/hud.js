// HUD, sparse on purpose: six label groups and no more.
// 1 headline decision, 2 NEXT MOVE watch panel, 3 numbered
// options, 4 EXIT door, 5 state pill, 6 footer spec strip.
// Everything is large type; nothing whispers.
AQUA.drawHeadline = function (ctx, level) {
  ctx.fillStyle = 'rgba(3,20,30,0.92)'; ctx.fillRect(0, 0, 1024, 84);
  ctx.fillStyle = '#ffd166';
  ctx.font = '900 31px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('BANK $720 SAFE — OR CARRY x1.75 = $1,260', 26, 40);
  ctx.fillStyle = '#ff8fa3';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillText('ALARM +12% IF YOU CARRY · SEEN = DROP IT ALL', 26, 72);
  ctx.textAlign = 'right'; ctx.fillStyle = '#eafcff';
  ctx.font = '900 24px system-ui, sans-serif';
  ctx.fillText(level.wing.name.toUpperCase(), 998, 38);
  ctx.font = '700 20px system-ui, sans-serif'; ctx.fillStyle = '#9fd8e8';
  ctx.fillText('NIGHT ' + level.night + ' / 16 · LEVEL ' +
    level.levelNo, 998, 68);
};
AQUA.drawWatch = function (ctx, level) {
  // NEXT MOVE: who turns next, when, and who remembers you.
  const sorted = [...level.guards].sort((a, b) =>
    AQUA.nextTurnIn(a) - AQUA.nextTurnIn(b));
  const next = sorted[0];
  ctx.save();
  ctx.fillStyle = 'rgba(3,20,30,0.90)';
  ctx.beginPath(); ctx.roundRect(688, 96, 322, 92, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(150,220,240,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd166';
  ctx.font = '900 21px system-ui, sans-serif';
  ctx.fillText('NEXT MOVE', 706, 124);
  ctx.fillStyle = '#fff'; ctx.font = '800 25px system-ui, sans-serif';
  ctx.fillText(next.name + ' turns in ' +
    AQUA.nextTurnIn(next).toFixed(1) + 's', 706, 154);
  ctx.font = '700 19px system-ui, sans-serif'; ctx.fillStyle = '#9fd8e8';
  const vera = level.guards[0];
  ctx.fillText('VERA ' + Math.round(vera.suspicion) + '% · ' +
    AQUA.memoryLabel(vera), 706, 180);
  ctx.restore();
};
AQUA.drawOptions = function (ctx, level) {
  ctx.save();
  AQUA.OPTIONS.forEach((o, i) => {
    const y = 438 + i * 52;
    ctx.fillStyle = i === 1 ? 'rgba(120,53,4,0.94)' : 'rgba(3,20,30,0.92)';
    ctx.beginPath(); ctx.roundRect(24, y, 512, 44, 12); ctx.fill();
    ctx.strokeStyle = i === 1 ? '#ffd166' : 'rgba(150,220,240,0.6)';
    ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffd166'; ctx.textAlign = 'left';
    ctx.font = '900 25px system-ui, sans-serif';
    ctx.fillText(o.n + '  ' + o.label, 42, y + 31);
    ctx.fillStyle = '#eafcff'; ctx.font = '700 19px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(o.detail, 520, y + 30);
  });
  ctx.restore();
};
AQUA.drawPill = function (ctx, level, t) {
  const hidden = AQUA.inShade(level, level.hero, t) ||
    (level.inkUntil && level.seconds < level.inkUntil);
  const near = level.guards.some(g => g.suspicion > 55);
  const text = near ? 'NEAR MISS — VERA ' +
      Math.round(level.guards[0].suspicion) + '%'
    : hidden ? 'NIX — HIDDEN IN TANK-SHADOW' : 'NIX — IN THE OPEN';
  ctx.font = '900 22px system-ui, sans-serif';
  const w = ctx.measureText(text).width + 36;
  const x = AQUA.clamp(level.hero.x - w / 2, 16, 1024 - w - 16);
  const y = Math.max(96, level.hero.y - 132);
  ctx.fillStyle = near ? '#c1121f' : hidden ? '#0e7c86' : '#7f4f24';
  ctx.beginPath(); ctx.roundRect(x, y, w, 36, 18); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
  ctx.fillText(text, x + w / 2, y + 25);
};
AQUA.drawFooter = function (ctx, level) {
  ctx.fillStyle = 'rgba(3,20,30,0.94)'; ctx.fillRect(0, 596, 1024, 44);
  ctx.textAlign = 'left'; ctx.fillStyle = '#eafcff';
  ctx.font = '800 19px system-ui, sans-serif';
  ctx.fillText('384 LEVELS · 1,152 MEDALS · 24 BOSSES', 26, 625);
  ctx.textAlign = 'center'; ctx.fillStyle = '#9fd8e8';
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillText('Q LURE -$25 · F INK -$90 · E DASH -$40', 585, 625);
  ctx.textAlign = 'right'; ctx.fillStyle = '#2ee66b';
  ctx.font = '900 21px system-ui, sans-serif';
  ctx.fillText('BOT 384/384 UNSEEN', 998, 625);
};
AQUA.drawRoutes = function (ctx, level) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2;
  ctx.setLineDash([3, 9]);
  for (const g of level.guards) {
    ctx.beginPath();
    g.route.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.closePath(); ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
};
