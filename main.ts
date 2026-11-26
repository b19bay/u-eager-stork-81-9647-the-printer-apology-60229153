import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry about the jam. Your document was so boring I fell asleep mid-print and choked on the staples.";

// The gate allows 1–120 characters; the line is exactly 99.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  console.error(`Line must be 1-120 non-blank characters, got ${LINE.length}.`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("Line must be a single line.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set; nothing to write to.");
  process.exit(1);
}

const target = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, "utf8");

// Read-back check: what landed on disk must be byte-identical to the line.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  console.error("Read-back mismatch: entry.txt does not match the line.");
  process.exit(1);
}
if (written.length !== 99) {
  console.error(`Expected exactly 99 characters, got ${written.length}.`);
  process.exit(1);
}
