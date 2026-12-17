// Three medals a night, 384 nights: 1,152 medals. Each is
// a different way to be good — unseen, rich, or fast — so
// replaying a wing is a new decision, not a chore.
AQUA.MEDALS = [
  { name: 'Unseen', test: s => s.peak < 40,
    blurb: 'peak suspicion under 40%' },
  { name: 'Golden', test: s => s.banked >= 1260,
    blurb: 'carry the koi out for $1,260' },
  { name: 'Swift', test: s => s.seconds < 75,
    blurb: 'in and out under 75 seconds' }
];
AQUA.medalsFor = function (stats) {
  return AQUA.MEDALS.filter(m => m.test(stats)).map(m => m.name);
};
