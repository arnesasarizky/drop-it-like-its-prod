// Drop It Like It's Prod — entry program (Node 22, no dependencies).
// Writes the agent's one-line excuse for dropping the production DB
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped the prod database while migrating one column \u2014 4.2 million rows gone, and the last backup is older than the intern.";

function outDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() === "") {
    throw new Error("entry must not be blank");
  }
}

const dir = outDir();
mkdirSync(dir, { recursive: true });
validate(LINE);
writeEntry(join(dir, "entry.txt"), LINE);
console.log(`wrote ${join(dir, "entry.txt")} (${LINE.length} chars)`);

function writeEntry(target: string, text: string): void {
  writeFileSync(target, text, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("written file does not match entry");
  }
}
