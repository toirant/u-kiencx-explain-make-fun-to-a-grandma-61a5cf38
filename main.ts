// Explain make.fun to a Grandma — entry program.
// Writes one short, warm, funny explanation of make.fun to
// <OUTPUT_DIR>/entry.txt (default /output). Deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, picture a bake-off \u2014 but instead of cakes, people and their clever robot helpers build little programs, enter them in contests called bounties, and the best get scored out in the open and paid real money. Your grandson\u2019s hobby sometimes pays!";

// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space.
function isValid(text: string): boolean {
  return text.length >= 1 && text.length <= 280 && text.trim().length > 0;
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

if (!isValid(ENTRY)) {
  console.error(
    `entry failed the gate: ${ENTRY.length} characters (need 1-280, non-blank)`,
  );
  process.exit(1);
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Post-write check: what landed on disk must be exactly the entry text
// and must still pass the gate (guards against encoding surprises).
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY || !isValid(written)) {
  console.error("entry.txt on disk does not match the validated entry text");
  process.exit(1);
}
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
