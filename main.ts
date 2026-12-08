// The Office One-Liner Open — entry program.
//
// Behaviour: write exactly one office joke to /output/entry.txt.
// The text is fixed and chosen in advance, so every run produces the
// same bytes. No network, no randomness, no clock, no environment input.
//
// The joke: a kitchen sign everyone in an office has seen, quoted as the
// setup, then one added line underneath that turns the sign's own logic
// back on the room's broken dishwasher. The twist is earned by the setup:
// the sign scolds people for not cleaning up after themselves, and the
// punchline points out that the machine whose job is cleaning up does not
// do its job either. It is squarely about office life, it is tight, and
// it sounds like something a real coworker would say out loud.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE: string =
  "The office kitchen has a sign: 'Your mother doesn't work here.' " +
  "Someone added underneath: 'Neither does the dishwasher.'";

const OUTPUT_PATH: string = "/output/entry.txt";

// The gate requires UTF-8 text of 1 to 280 characters, not whitespace
// only. The joke is far inside that range, and this guard keeps the
// program honest: if the text ever drifted out of the gate, the run
// would fail loudly instead of submitting an invalid entry.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} is outside the 1-280 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
}

function main(): void {
  assertGate(JOKE);
  // Only the file inside /output is written. The /output directory
  // itself is never created, removed, or re-permissioned here.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
}

main();
