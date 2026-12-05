// Your Job in 2027: The Sharpest Line
// Writes a single sharp line — a prediction/roast about what AI does to
// debugging work by 2027 — to /output/entry.txt.
//
// The line: debugging stops being something a person does to code and
// becomes something a person mediates between models. One model writes a
// fix, another model's test breaks, and the human in the middle is left
// asking the first model to explain the second model's failure. It names
// the job (debugging), pins the twist to a detail only someone who ships
// code would think of (models fixing each other's tests), and lands in a
// single beat with no setup and no second sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "By 2027, debugging will mean asking one model why another model's fix broke the test a third model wrote.";

// The gate: 1-140 characters, not only whitespace, exactly one line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`gate failed: length ${LINE.length} outside 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("gate failed: entry must be a single line");
}

// The grader runs this in a sandbox where /output exists; allow an
// override only so the entry can be verified locally.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
// Deterministic self-check: what was written must read back as the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("self-check failed: entry.txt does not match LINE");
}
console.log(`wrote ${outPath} (${LINE.length} chars)`);
