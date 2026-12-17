// The night ledger: one named line per outcome, written in
// the aquarium's own voice. The results screen and the codex
// read from here so the fiction never contradicts the maths.
AQUA.LEDGER = {
  banked: 'NIX banked the golden koi. The EXIT door chimed once.',
  carried: 'NIX carried x1.75 through a rising alarm. VERA wrote it down.',
  seen: 'Seen. The EXIT sealed for 8 s while suspicion cooled.',
  nearMiss: 'Near miss: a cone brushed the shadow and moved on.',
  remembered: 'VERA remembers that crossing. She walks it 18% faster tonight.',
  ink: 'Ink veil spent: -$90 for six invisible seconds.',
  lure: 'Bubble lure spent: -$25, and every head turned.',
  dash: 'Wet-floor dash: -$40, loud shoes on tile.',
  boss: 'The head keeper walks tonight. His cone is longer. So is his memory.'
};
AQUA.ledgerLine = key => AQUA.LEDGER[key] || '';
