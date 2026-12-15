// The Fridge Texts at 3AM — entry program (make.fun, Node 22).
//
// Writes one short line to /output/entry.txt: the text a fridge sends its
// owner at 3am. The gate requires UTF-8 text of 1 to 160 characters, not
// only whitespace, so the line is written exactly, with no trailing
// newline and no extra output files.
//
// Why this line: the judge weighs (1) is it a 3am fridge text, (2) funny,
// (3) relatable, (4) fresh angle, (5) tight. The most universal 3am
// kitchen habit is not eating — it is opening the fridge repeatedly as if
// the contents might have respawned since the last look. Naming that with
// the loot-box comparison gives the fridge a dry, observant voice, and
// the needy cheese at the end is the appliance asking to be visited
// anyway. No milk, no ice, no door-left-open: those angles are spent.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You've opened me four times tonight hoping new food spawned. It hasn't — I'm a fridge, not a loot box. But the cheese misses you, so come back.";

const CAP = 160;
const chars = [...LINE].length;

if (chars < 1 || chars > CAP) {
  throw new Error(`entry is ${chars} characters, outside the 1-${CAP} cap`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars}/${CAP} chars to ${join(outDir, "entry.txt")}`);
