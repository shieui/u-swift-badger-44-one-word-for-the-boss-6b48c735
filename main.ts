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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
