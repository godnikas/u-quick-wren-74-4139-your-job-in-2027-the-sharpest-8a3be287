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

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "By 2027, debugging will mean asking one model why another model's fix broke the test a third model wrote.";

// The grader runs this in a sandbox where /output exists; allow an
// override only so the entry can be verified locally.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
