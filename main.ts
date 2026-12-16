// Snooze excuse entry: a tiny courtroom drama where the pillow wins a recess.
// Writes the entry text to the make.fun output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My pillow sued the alarm for noise. Court granted a 9-minute recess.";

const length = [...line].length;
if (length < 1 || length > 120) {
  throw new Error(`entry length ${length} is outside 1-120`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
