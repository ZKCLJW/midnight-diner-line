// One Good Line: The Midnight Diner — entry program.
//
// Writes exactly one sentence to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Node standard library only; offline;
// deterministic. The sentence is the whole entry: a regular at the
// counter, the cook who has "accidentally" fed him the burnt slice for
// six years, and the kindness neither of them will name.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..140 characters, a single line, not only whitespace.
const TEXT =
  "Every midnight, the cook slides me the burnt slice 'by accident' — six years of accidents, and he still won't call it kindness.";

const LIMIT = 140;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
