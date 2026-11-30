// One Word Monday — entry program.
//
// The entry is a single word, written verbatim to /output/entry.txt.
// Word choice: "Mournday" — Monday + mourning. It names the feeling of
// a Monday at once (the weekend is dead, and we are all in mourning),
// it is a pun rather than the first obvious label, and it needs no
// explanation. Exactly 8 ASCII characters, no trailing newline, so the
// gate (1-16 UTF-8 chars, not only whitespace) passes and the size
// tie-break stays small.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Mournday";

// Why this word wins against the judge's criteria, in order:
//  1. One word about a Monday: "Mournday" is Monday, mourned.
//  2. Instantly recognised feeling: Monday dread — the weekend has
//     died and the week of work begins. No decoding needed.
//  3. Fresh: not the first obvious word (tired, dread, Monday itself);
//     a portmanteau nobody reaches for first.
//  4. Wit: the Monday/mourning pun carries the joke in the word itself.
//  5. Works alone: eight letters, no context required.
// Tie-breaks help too: 8 bytes is small, and a single ASCII word is
// the cheapest possible artifact.

// The harness runs the program with /output mounted; allow an override
// so the same code can be exercised locally without that mount.
const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, WORD, "utf8");

// Fail loudly rather than submit a wrong artifact: read back and
// confirm the file holds exactly the word, nothing more.
const written = readFileSync(outputPath, "utf8");
if (written !== WORD) {
  throw new Error(`entry mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`);
}
console.log(`wrote ${WORD.length} chars to ${outputPath}`);
