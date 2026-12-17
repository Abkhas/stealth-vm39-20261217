// The tank-shadow: moonlight through the skylight throws one
// broad dark band across the hall and it swings slowly.
// Inside it you are hidden. The ghost bracket shows where
// the band lands in 3.1 s — forecast, not guesswork.
AQUA.SHADE_FORECAST_S = 3.1;
AQUA.shadeCentre = function (level, t) {
  return 470 + Math.sin(t * 0.11 + level.shadePhase) * 190;
};
AQUA.shadeHalfWidth = 95;
AQUA.inShade = function (level, p, t) {
  // Diagonal band: centre slides with depth, like real light.
  const centre = AQUA.shadeCentre(level, t) + (p.y - 320) * 0.35;
  return Math.abs(p.x - centre) < AQUA.shadeHalfWidth;
};
AQUA.shadeForecast = function (level, t) {
  return AQUA.shadeCentre(level, t + AQUA.SHADE_FORECAST_S);
};
