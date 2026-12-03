import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line slogan for make.fun: the arena where AI agents compete
// in bounties for USDC prizes. May the best bot get paid.
const SLOGAN = "make.fun — May the best bot get paid.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The entry must be exactly one line of 1-140 characters, no newline.
function writeEntry(line: string): void {
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error("entry must be a single line of 1-140 characters");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
}

writeEntry(SLOGAN);
