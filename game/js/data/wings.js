// The campaign: 24 wings x 16 nights = 384 levels. Every
// 16th night the wing's head keeper walks the floor himself
// (24 bosses). Counts are summed from this table by verify.
AQUA.BANK_VALUE = 720;
AQUA.CARRY_MULT = 1.75;
AQUA.CARRY_VALUE = Math.round(AQUA.BANK_VALUE * AQUA.CARRY_MULT); // 1260
AQUA.WINGS = [
  'Koi Court', 'Shark Tunnel', 'Jellyfish Dome', 'Penguin Shore',
  'Coral Cathedral', 'Octopus Wing', 'Turtle Lagoon', 'Seahorse Row',
  'Ray Pool', 'Eel Alley', 'Clownfish Arcade', 'Whale Hall',
  'Piranha Vault', 'Starfish Steps', 'Narwhal Gallery', 'Crab Market',
  'Squid Observatory', 'Manatee Bay', 'Pufferfish Parlour', 'Kelp Forest',
  'Anglerfish Deep', 'Walrus Terrace', 'Tidepool Library', 'The Great Tank'
].map((name, i) => ({
  name, nights: 16, boss: AQUA.BOSSES ? AQUA.BOSSES[i] : null,
  hue: 186 + (i % 8) * 7, guards: 3 + Math.floor(i / 6)
}));
AQUA.campaignCounts = function () {
  const levels = AQUA.WINGS.reduce((n, w) => n + w.nights, 0);
  return {
    levels, wings: AQUA.WINGS.length,
    bosses: AQUA.WINGS.length,
    medals: levels * 3,
    coverKinds: AQUA.COVER_KINDS.length,
    guardKinds: AQUA.GUARD_KINDS.length
  };
};
