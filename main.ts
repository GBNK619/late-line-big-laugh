import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My alarm went off, I hit snooze, and somehow woke up in a different week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read-back validation: the file on disk must be byte-identical to the line.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== line) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`wrote entry.txt (${line.length} characters, read-back verified)`);
