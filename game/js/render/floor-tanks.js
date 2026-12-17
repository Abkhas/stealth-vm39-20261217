// The hall itself: wet tile floor, big glass tanks with
// fish and coral inside, one swinging band of tank-shadow.
// Concrete place first — the systems sit on top of it.
AQUA.drawFloor = function (ctx, level, t) {
  const grad = ctx.createLinearGradient(0, 0, 0, 640);
  grad.addColorStop(0, '#0b2e3d'); grad.addColorStop(1, '#071e2a');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1024, 640);
  ctx.strokeStyle = 'rgba(140,220,230,0.07)'; ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 84); ctx.lineTo(x - 30, 640); ctx.stroke();
  }
  for (let y = 120; y <= 640; y += 58) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
  }
  // Moonlight pool from the skylight.
  const pool = ctx.createRadialGradient(500, 300, 60, 500, 300, 430);
  pool.addColorStop(0, 'rgba(190,240,255,0.13)');
  pool.addColorStop(1, 'rgba(190,240,255,0)');
  ctx.fillStyle = pool; ctx.fillRect(0, 84, 1024, 556);
};
AQUA.drawShade = function (ctx, level, t) {
  const c = AQUA.shadeCentre(level, t);
  const f = AQUA.shadeForecast(level, t);
  ctx.save();
  ctx.fillStyle = 'rgba(8,20,80,0.66)';
  ctx.beginPath();
  ctx.moveTo(c - 95 - 112, 84); ctx.lineTo(c + 95 - 112, 84);
  ctx.lineTo(c + 95 + 112, 640); ctx.lineTo(c - 95 + 112, 640);
  ctx.closePath(); ctx.fill();
  // Forecast ghost: where the shadow lands in 3.1 s.
  ctx.strokeStyle = 'rgba(150,200,255,0.85)'; ctx.lineWidth = 3;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(f - 95 - 112, 84); ctx.lineTo(f - 95 + 112, 640);
  ctx.moveTo(f + 95 - 112, 84); ctx.lineTo(f + 95 + 112, 640);
  ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
};
AQUA.drawTank = function (ctx, tank, t) {
  const { x, y, w, h } = tank;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(x + 8, y + h - 4, w, 14);
  const water = ctx.createLinearGradient(x, y, x, y + h);
  water.addColorStop(0, 'hsl(' + tank.kind.hue + ',72%,34%)');
  water.addColorStop(1, 'hsl(' + (tank.kind.hue + 18) + ',78%,18%)');
  ctx.fillStyle = water; ctx.fillRect(x, y, w, h);
  // Coral and kelp silhouettes.
  ctx.fillStyle = 'rgba(255,120,110,0.75)';
  for (let i = 0; i < 4; i++) {
    const cx = x + 22 + i * (w - 44) / 3;
    ctx.beginPath();
    ctx.arc(cx, y + h - 12, 13 - i % 2 * 4, Math.PI, 0); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(70,220,160,0.8)'; ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    const kx = x + 30 + i * (w - 60) / 2;
    ctx.beginPath(); ctx.moveTo(kx, y + h);
    ctx.quadraticCurveTo(kx + Math.sin(t + i) * 10, y + h * 0.55,
      kx + Math.sin(t * 0.8 + i * 2) * 14, y + 22);
    ctx.stroke();
  }
  // Fish: simple bright bodies with tails, always moving.
  for (let i = 0; i < tank.fish; i++) {
    const fx = x + 26 + ((tank.seed * 37 + i * 53 + t * (14 + i * 4)) % (w - 52));
    const fy = y + 26 + ((i * 29 + tank.seed) % Math.max(20, h - 52));
    ctx.fillStyle = ['#ffd166', '#ff8fa3', '#7bf1d3', '#f4f1de'][i % 4];
    ctx.beginPath(); ctx.ellipse(fx, fy, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(fx - 12, fy); ctx.lineTo(fx - 21, fy - 7);
    ctx.lineTo(fx - 21, fy + 7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#06222e';
    ctx.beginPath(); ctx.arc(fx + 7, fy - 1, 2, 0, Math.PI * 2); ctx.fill();
  }
  // Bubbles.
  ctx.strokeStyle = 'rgba(220,250,255,0.65)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    const bx = x + 18 + (i * 41 + tank.seed) % (w - 36);
    const by = y + h - ((t * 26 + i * 31) % (h - 16)) - 8;
    ctx.beginPath(); ctx.arc(bx, by, 3 + i % 3, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(200,245,255,0.9)'; ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath();
  ctx.moveTo(x + 14, y + h); ctx.lineTo(x + w * 0.42, y);
  ctx.lineTo(x + w * 0.58, y); ctx.lineTo(x + 44, y + h);
  ctx.closePath(); ctx.fill();
};
