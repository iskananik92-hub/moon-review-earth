// One Line: The Moon's Review of Earth
// Writes a single line (<=140 chars) in the voice of the Moon reviewing Earth
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four billion years of pulling your tides, and my only thank-you was a flag, a footprint, and a species that now blames me for its insomnia.";

if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
