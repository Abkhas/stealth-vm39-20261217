// Results: what the night paid, which medals, who remembers
// you tomorrow. One screen, large type, ledger voice.
AQUA.drawResults = function (ctx) {
  AQUA.drawScene(ctx, AQUA.level, { deciding: false });
  ctx.fillStyle = 'rgba(2,14,22,0.78)'; ctx.fillRect(0, 84, 1024, 512);
  const r = AQUA.result;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2ee66b'; ctx.font = '900 58px system-ui, sans-serif';
  ctx.fillText('OUT THE EXIT: $' + r.value, 512, 210);
  ctx.fillStyle = '#eafcff'; ctx.font = '800 26px system-ui, sans-serif';
  ctx.fillText(r.line, 512, 262);
  ctx.fillStyle = '#ffd166'; ctx.font = '900 32px system-ui, sans-serif';
  ctx.fillText(r.medals.length
    ? 'MEDALS: ' + r.medals.join(' · ').toUpperCase()
    : 'NO MEDALS TONIGHT', 512, 330);
  ctx.fillStyle = '#9fd8e8'; ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillText('Peak suspicion ' + Math.round(r.stats.peak) +
    '% · ' + Math.round(r.stats.seconds) + ' s · streak ' +
    AQUA.progress.streak, 512, 382);
  if (r.remembered.length) {
    ctx.fillStyle = '#ff8fa3';
    ctx.fillText(r.remembered.join(', ') +
      ' REMEMBERS — 18% FASTER TOMORROW', 512, 428);
  }
  ctx.fillStyle = '#fff'; ctx.font = '900 27px system-ui, sans-serif';
  ctx.fillText('PRESS ENTER — NEXT NIGHT', 512, 520);
};
