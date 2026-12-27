// One-line excuse, blurted out by someone just caught waking up in a work meeting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I closed my eyes to visualize the roadmap, took the exit ramp to REM, and woke up at the action items.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

console.log(line);
