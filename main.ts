// One Word for Monday — entry program.
//
// The competition asks for a single word to replace "Monday": a name that
// reads like a real day name on a calendar, is easy to say and remember,
// feels brisk rather than gloomy, and slides into any sentence where
// "Monday" would go.
//
// The word is "Nova": a new star. A new week begins the way a new star
// appears — bright, brisk, and unmistakably a name. "See you on Nova."
// "Nova morning." Four letters, pronounceable at first hearing, and it
// carries none of the gloom the old name drags with it.

import { mkdirSync, writeFileSync } from "node:fs";

// The single replacement name for Monday.
const WORD = "Nova";

// Guard the gate before writing: the entry must be one word, 1-20
// characters, no spaces, not only whitespace. Fail loudly instead of
// shipping an invalid file.
if (!/^\S{1,20}$/.test(WORD)) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

// The grader runs this program in a sandbox and reads /output/entry.txt.
// OUTPUT_DIR lets the same program be verified locally without root.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
