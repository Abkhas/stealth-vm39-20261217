// Scene composition, back to front: floor, shadow, routes,
// cones, tanks, koi, people, EXIT, then the six HUD groups.
// EXIT is drawn after the cones so nothing ever covers it.
AQUA.drawScene = function (ctx, level, opts) {
  const t = level.seconds;
  AQUA.drawFloor(ctx, level, t);
  AQUA.drawShade(ctx, level, t);
  AQUA.drawRoutes(ctx, level);
  for (const g of level.guards) AQUA.drawCone(ctx, g);
  for (const tank of level.tanks) AQUA.drawTank(ctx, tank, t);
  if (!level.koi.taken) {
    // The golden koi waits in its glass court between tanks.
    const kx = level.koi.x - 68, ky = level.koi.y - 42;
    const water = ctx.createLinearGradient(kx, ky, kx, ky + 84);
    water.addColorStop(0, 'rgba(16,110,130,0.95)');
    water.addColorStop(1, 'rgba(8,60,90,0.95)');
    ctx.fillStyle = water; ctx.fillRect(kx, ky, 136, 84);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4;
    ctx.strokeRect(kx, ky, 136, 84);
    ctx.fillStyle = 'rgba(255,120,110,0.8)';
    ctx.beginPath(); ctx.arc(kx + 24, ky + 84, 14, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(kx + 112, ky + 84, 11, Math.PI, 0); ctx.fill();
    AQUA.drawKoi(ctx, level.koi.x, level.koi.y, 1.6, t);
  }
  for (const g of level.guards) AQUA.drawGuard(ctx, g, t);
  AQUA.drawHero(ctx, level, t);
  AQUA.drawExit(ctx, level, t);
  AQUA.drawHeadline(ctx, level);
  AQUA.drawWatch(ctx, level);
  if (opts && opts.deciding) AQUA.drawOptions(ctx, level);
  AQUA.drawPill(ctx, level, t);
  AQUA.drawFooter(ctx, level);
  if (opts && opts.banner) {
    ctx.fillStyle = 'rgba(3,20,30,0.88)';
    ctx.beginPath(); ctx.roundRect(212, 250, 600, 84, 16); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.font = '900 34px system-ui, sans-serif';
    ctx.fillText(opts.banner, 512, 302);
  }
};
