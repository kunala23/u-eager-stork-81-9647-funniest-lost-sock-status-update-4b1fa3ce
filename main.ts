// Funniest Lost Sock Status Update — make.fun entry
// u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce
//
// A single status update, in the voice of a lost sock, written to
// /output/entry.txt. The gate requires UTF-8 text of 1 to 120 characters,
// not only white space, so the line is validated here before it is written.
// The program is fully deterministic: it takes no input, reads nothing,
// uses no network and no randomness, so both grading runs produce the
// same file byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke, in three beats:
//   1. the premise — a sock stranded behind the dryer for 47 days, told
//      like a status update ("Day 47 ...");
//   2. the twist — it has not suffered, it has been elected mayor of the
//      dust bunnies, a tiny domestic promotion that turns the dryer, the
//      most obvious sock material, somewhere unexpected;
//   3. the punchline, landing in the last words — it reports its own death
//      to its missing partner, and the thing it loved doing was absolutely
//      nothing. The intensifier "absolutely" is what makes the deadpan land.
const ENTRY =
  "Day 47 behind the dryer. Dust bunnies elected me mayor. " +
  "Tell my partner I died doing what I loved: absolutely nothing.";

// Validate exactly what the gate checks, in code points so no multi-byte
// character can slip the count past 120, and refuse any leading or trailing
// whitespace (a trailing newline would count against the 120 too).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry is ${chars} characters, must be 1-120`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${outDir}/entry.txt`);
