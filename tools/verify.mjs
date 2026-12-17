// Verify THE AQUARIUM AFTER DARK counts + patience-bot proof.
// Loads the game's own data/system files in a window shim,
// sums the campaign, walks the bot through all 384 levels.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const files = [
  'game/js/core/rng.js', 'game/js/core/math2d.js',
  'game/js/core/storage.js', 'game/js/core/audio.js',
  'game/js/data/names.js', 'game/js/data/wings.js',
  'game/js/data/cover-kinds.js', 'game/js/data/guard-kinds.js',
  'game/js/data/tools-data.js', 'game/js/data/medals-data.js',
  'game/js/data/ledger-lines.js',
  'game/js/world/patrols.js', 'game/js/world/level-gen.js',
  'game/js/world/shade.js', 'game/js/world/exits.js',
  'game/js/systems/detection.js', 'game/js/systems/guard-ai.js',
  'game/js/systems/bank-carry.js', 'game/js/systems/tools.js',
  'game/js/systems/memory.js', 'game/js/systems/scoring.js',
  'game/js/systems/bot.js'
];
for (const f of files) eval(readFileSync(join(root, f), 'utf8'));

const counts = AQUA.campaignCounts();
const bot = AQUA.botCampaign();
console.log(JSON.stringify({ counts, bot,
  bank: AQUA.BANK_VALUE, carry: AQUA.CARRY_VALUE,
  carryMath: AQUA.BANK_VALUE * AQUA.CARRY_MULT }, null, 2));
const ok = counts.levels === 384 && counts.medals === 1152 &&
  counts.bosses === 24 && counts.wings === 24 &&
  counts.coverKinds === 24 && counts.guardKinds === 14 &&
  bot.ok === 384 && bot.peak < 40 &&
  AQUA.CARRY_VALUE === AQUA.BANK_VALUE * AQUA.CARRY_MULT;
console.log(ok ? 'VERIFY OK: 384/384 bot, peak ' + bot.peak + '%'
               : 'VERIFY FAILED');
process.exit(ok ? 0 : 1);
