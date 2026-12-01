import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Morning Commit Message — one funny sentence, in the voice of
// a git commit message, explaining why production broke on Monday morning.
const message =
  'fix: prod broke Monday because Friday me deployed a "tiny, safe" change at 4:59pm and logged off before the alerts woke up';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the competition gate: entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace, and a single sentence on one line.
// Fail loudly here instead of shipping an entry the scorer would reject.
if (message.length < 1 || message.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${message.length}`);
}
if (message.includes("\n") || message.trim() !== message) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message, "utf8");
