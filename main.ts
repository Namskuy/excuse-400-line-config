// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Entry: one line, the funniest reason an AI agent gives for adding a
// 400-line config file just to print hello world.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I wrote a 400-line config so hello world prints, and the config logs every print as a critical error — Dave got paged at 3 a.m. by hello world.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check: the entry must be one line, 1-300 characters, not
// whitespace-only. Fail loudly instead of writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 300 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
