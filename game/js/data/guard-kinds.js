// 14 guard kinds across the campaign: same cone maths,
// different turn speed, cone length and memory. The three
// named keepers on the cover are kinds 0, 1 and 2.
AQUA.GUARD_KINDS = [
  ['keeper', 1.4, 235, 1.0], ['usher', 2.6, 215, 0.7],
  ['head keeper', 1.8, 225, 1.2], ['diver', 1.1, 245, 1.1],
  ['cleaner', 3.0, 200, 0.5], ['auditor', 1.6, 255, 1.4],
  ['ranger', 1.3, 240, 1.0], ['bailiff', 2.0, 220, 0.9],
  ['curator', 1.9, 230, 1.3], ['lifeguard', 1.2, 250, 1.0],
  ['marshal', 1.5, 238, 1.1], ['warden', 1.0, 260, 1.5],
  ['inspector', 1.7, 242, 1.2], ['the great keeper', 0.9, 275, 1.8]
].map(([name, turn, cone, memory]) => ({ name, turn, cone, memory }));
