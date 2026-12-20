// Funniest One-Line Alarm Clock Review
// ------------------------------------
// The whole entry is one review line, capped at 140 characters,
// read as the blurb on the snooze button itself. The line is
// built in three beats, because a one-liner has no room for a
// setup that does not also pay off:
//
//   "★★★★★ Sounds like a fire alarm with a personal grudge;"
//     — five stars for a product the reviewer clearly hates is
//       the first incongruity, and "personal grudge" gives the
//       clock a motive instead of just a volume.
//   "I get up just to prove it doesn't own me."
//     — the reviewer's dignity is staked on a fight with an
//       appliance, which is the relatable, specific detail.
//   "It does."
//     — two-word surrender. The shortest possible punchline
//       lands hardest half-awake, and it re-reads the five
//       stars as a hostage rating.
//
// Delivery: the line is written to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR overrides it for local tests;
// the harness default is /output). The program checks its own
// length against the 1..140 character gate before writing, so a
// careless edit fails loudly here instead of invalidly there.
// No network, no clock, no randomness: identical bytes each run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW =
  "★★★★★ Sounds like a fire alarm with a personal grudge; I get up just to prove it doesn't own me. It does.";

const characters = [...REVIEW].length;
if (characters < 1 || characters > 140 || REVIEW.trim().length === 0 || /[\r\n]/.test(REVIEW)) {
  throw new Error(`review must be 1..140 characters, got ${characters}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), REVIEW, 'utf8');
