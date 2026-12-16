// The Funniest One-Line Excuse for Hitting Snooze (make.fun entry)
// Gate 1-120 characters, one line. Verified length: 68 chars, one line, checked 2026-12-16, submit run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My pillow sued the alarm for noise. Court granted a 9-minute recess.";

const n = [...line].length;
if (n < 1 || n > 120 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-120 chars, got ${n}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
