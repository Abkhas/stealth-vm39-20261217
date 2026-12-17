// People: keepers in navy with torches, NIX in orange with
// a mop bucket, the golden koi glowing in its court tank.
// Big silhouettes, readable at thumbnail size.
AQUA.drawCone = function (ctx, g) {
  ctx.save();
  const grad = ctx.createRadialGradient(g.x, g.y, 10, g.x, g.y, g.cone);
  grad.addColorStop(0, 'rgba(255,45,45,0.62)');
  grad.addColorStop(1, 'rgba(255,45,45,0.30)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(g.x, g.y);
  ctx.arc(g.x, g.y, g.cone, g.angle - AQUA.CONE_HALF_ANGLE,
    g.angle + AQUA.CONE_HALF_ANGLE);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,90,90,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
};
AQUA.drawGuard = function (ctx, g, t) {
  ctx.save(); ctx.translate(g.x, g.y); ctx.scale(1.18, 1.18);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 24, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
  // Coat, head, cap, torch arm pointing down the cone.
  ctx.fillStyle = '#1d3557';
  ctx.beginPath();
  ctx.moveTo(-15, 24); ctx.lineTo(-11, -12); ctx.lineTo(11, -12);
  ctx.lineTo(15, 24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(0, -20, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#14263f';
  ctx.fillRect(-12, -32, 24, 8);
  ctx.fillRect(-12, -25, 30, 4);
  const tx = Math.cos(g.angle) * 22, ty = Math.sin(g.angle) * 22;
  ctx.strokeStyle = '#f2c9a0'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(6, -4); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(tx, ty, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Name + suspicion pill: the roster lives on the person.
  const label = g.name + ' ' + Math.round(g.suspicion) + '%';
  ctx.font = 'bold 17px system-ui, sans-serif';
  const w = ctx.measureText(label).width + 22;
  ctx.fillStyle = g.suspicion > 55 ? '#c1121f' : 'rgba(4,26,38,0.88)';
  ctx.beginPath(); ctx.roundRect(g.x - w / 2, g.y - 66, w, 26, 13); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
  ctx.fillText(label, g.x, g.y - 48);
};
AQUA.drawHero = function (ctx, level, t) {
  const h = level.hero;
  ctx.save(); ctx.translate(h.x, h.y); ctx.scale(1.22, 1.22);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath(); ctx.ellipse(0, 25, 21, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4841f';
  ctx.beginPath();
  ctx.moveTo(-14, 24); ctx.lineTo(-10, -12); ctx.lineTo(10, -12);
  ctx.lineTo(14, 24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd9b3';
  ctx.beginPath(); ctx.arc(0, -20, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0e7c86'; ctx.fillRect(-12, -32, 24, 9);
  // Mop bucket: NIX belongs here, that is the disguise.
  ctx.fillStyle = '#e9ecef'; ctx.fillRect(13, 8, 17, 15);
  ctx.fillStyle = '#48cae4'; ctx.fillRect(13, 8, 17, 5);
  if (h.hasKoi) AQUA.drawKoi(ctx, -16, 2, 0.8, t);
  ctx.restore();
};
AQUA.drawKoi = function (ctx, x, y, scale, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
  glow.addColorStop(0, 'rgba(255,205,60,0.75)');
  glow.addColorStop(1, 'rgba(255,205,60,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath(); ctx.ellipse(0, 0, 20, 9, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-18, 4); ctx.lineTo(-30, -6); ctx.lineTo(-28, 12);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath(); ctx.ellipse(4, -3, 9, 4, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a00';
  ctx.beginPath(); ctx.arc(13, -3, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};
AQUA.drawExit = function (ctx, level, t) {
  const e = level.exit;
  const sealed = AQUA.exitSealedFor(level) > 0;
  ctx.save();
  ctx.fillStyle = sealed ? '#5a1116' : '#0b3d24';
  ctx.fillRect(e.x, e.y, e.w, e.h);
  ctx.strokeStyle = sealed ? '#ff5964' : '#2ee66b'; ctx.lineWidth = 5;
  ctx.strokeRect(e.x, e.y, e.w, e.h);
  ctx.fillStyle = sealed ? '#ff5964' : '#2ee66b';
  ctx.font = '900 30px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('EXIT', e.x + e.w / 2, e.y + 42);
  // Running figure + arrow: goal reads without words too.
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText('→', e.x + e.w / 2, e.y + 96);
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(sealed ? 'SEALED ' +
    Math.ceil(AQUA.exitSealedFor(level)) + 's' : '$720 SAFE',
    e.x + e.w / 2, e.y + 128);
  if (!sealed) {
    ctx.fillStyle = 'rgba(46,230,107,' +
      (0.10 + 0.05 * Math.sin(t * 3)) + ')';
    ctx.fillRect(e.x - 26, e.y, 26, e.h);
  }
  ctx.restore();
};
