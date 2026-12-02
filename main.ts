import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My alarm went off, I hit snooze, and somehow woke up in a different week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} characters)`);
