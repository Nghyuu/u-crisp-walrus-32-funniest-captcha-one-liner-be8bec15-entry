import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, spoken by the CAPTCHA itself to the human.
// Angle: the CAPTCHA judges the human's mouse movement — a perfectly
// straight cursor is suspicious, because real humans wobble.
const line =
  "Your cursor moved in a perfectly straight line. Humans wobble. Please wobble, then try again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve the output path from the environment only; never fall back
// to a local ./output directory.
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
