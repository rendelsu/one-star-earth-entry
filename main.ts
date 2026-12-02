import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "1 star: 71% water and almost none drinkable; gravity locks the exit, aging charges daily, and breathing has no opt-out.";

if (entryLine.length < 1 || entryLine.length > 159) {
  throw new Error("entry line must be 1 to 159 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
