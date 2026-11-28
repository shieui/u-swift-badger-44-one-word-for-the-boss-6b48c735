// One Word for the Boss — make.fun entry.
// Writes exactly one word describing the boss to /output/entry.txt.
//
// The word: "Hoverer".
// Every worker has met this boss: the one who stands behind your chair,
// watches you type, and asks "how's that going?" every ten minutes.
// It is a real English word, funny on its own, true in any workplace
// (office, kitchen, warehouse), and fresher than "micromanager" —
// a hoverer IS a micromanager, caught in a single vivid image.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Hoverer";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry must be exactly one word: 1-20 ASCII letters, no whitespace
// or newline, pure ASCII. Fail loudly rather than writing a bad entry.
if (!/^[A-Za-z]{1,20}$/.test(WORD)) {
  console.error(`Invalid entry word: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, WORD, "utf8");
