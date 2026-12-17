// Title: the aquarium at night behind the name, the whole
// promise in three lines, campaign map of 24 wings below.
AQUA.drawTitle = function (ctx) {
  AQUA.drawScene(ctx, AQUA.level, { deciding: false });
  ctx.fillStyle = 'rgba(2,14,22,0.86)'; ctx.fillRect(0, 84, 1024, 512);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.font = '900 64px system-ui, sans-serif';
  ctx.fillText('THE AQUARIUM AFTER DARK', 512, 190);
  ctx.fillStyle = '#eafcff'; ctx.font = '800 27px system-ui, sans-serif';
  ctx.fillText('Steal the golden koi. Bank $720 — or carry x1.75 = $1,260.', 512, 238);
  ctx.fillStyle = '#9fd8e8'; ctx.font = '700 23px system-ui, sans-serif';
  ctx.fillText('Hide in the tank-shadow. Watch VERA. Leave by the EXIT.', 512, 276);
  // Campaign map: 24 wings, current one lit.
  AQUA.WINGS.forEach((wing, i) => {
    const x = 92 + (i % 8) * 112, y = 330 + Math.floor(i / 8) * 62;
    const current = Math.floor((AQUA.progress.level - 1) / 16) === i;
    ctx.fillStyle = current ? '#ffd166' : 'rgba(20,80,100,0.9)';
    ctx.beginPath(); ctx.roundRect(x - 50, y - 24, 100, 44, 10); ctx.fill();
    ctx.fillStyle = current ? '#3a2a00' : '#cfeef7';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText(wing.name.replace('The ', '').split(' ')[0]
      .toUpperCase(), x, y + 5);
  });
  ctx.fillStyle = '#fff'; ctx.font = '900 26px system-ui, sans-serif';
  ctx.fillText('PRESS ENTER — NIGHT ' + AQUA.progress.level +
    ' · $' + AQUA.progress.banked + ' BANKED · ' +
    AQUA.progress.medals + ' MEDALS', 512, 566);
};
