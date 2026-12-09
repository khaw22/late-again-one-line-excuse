// Late Again: The One-Line Excuse-Off — a make.fun program/v1 entry.
//
// The whole program is a line writer: it writes one excuse for arriving
// late to /output/entry.txt, exactly as the harness contract requires
// (UTF-8 text, 1–140 characters, a single sentence, no trailing newline
// so the byte count stays tight).
//
// The line twists the stock traffic excuse: the obstacle is a
// driving-school car doing nine miles an hour, and the sharp turn is
// that overtaking a learner felt like bullying — so he stayed behind it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

const LINE =
  "Sorry I'm late — I spent ten minutes behind a driving-school car doing nine miles an hour, and overtaking a learner felt like bullying.";

// Second-pass hardening: validate the line against the harness gate
// (UTF-8 text, 1–140 characters, exactly one sentence) before writing,
// so a future edit to LINE fails loudly here instead of at grading.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${chars}`);
  }
  const sentenceEnds = line.match(/[.!?]/g) ?? [];
  if (sentenceEnds.length !== 1 || !line.endsWith(".")) {
    throw new Error("entry line must be a single sentence ending in a period");
  }
}

assertGate(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
