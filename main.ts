// One-Shot TypeScript Prompt Formula — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). A reusable prompt formula to hand an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You are a senior TypeScript engineer building <APP> in one pass. Use strict mode, no any/unknown casts, and exhaustive types; handle every error with Result types and user-facing messages, never silent catches. Write Vitest tests for every public function, then run tsc --noEmit, eslint, and vitest until all pass. Before calling it done, show the failing-to-passing test log, the clean build output, and a 5-line summary of what changed; if any check fails, fix it and rerun the full loop.";

// The gate only accepts 1 to 1000 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 1000) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-1000`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
