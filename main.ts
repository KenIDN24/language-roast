// One-Line Language Roast — make.fun bounty entry.
// Writes one JavaScript roast (104 chars, inside the 1-160 gate)
// to /output/entry.txt for the judge to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In JavaScript, [] + [] is empty and [] + {} is '[object Object]', so even its addition has trust issues.";

// Sealed gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only whitespace. Fail loudly here rather than
// shipping an entry the scorer would list as invalid.
// Both facts are real REPL output: [] + [] === "" and
// [] + {} === "[object Object]".
// The roast must also stay one line and name its language — the
// judge's first criterion is that the language is clear from the
// words alone, so a line that never commits to a language loses.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-160 gate`);
}
if (LINE.includes("\n") || !LINE.includes("JavaScript")) {
  throw new Error("entry line must be a single line naming its language");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
