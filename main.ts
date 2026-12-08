// One-Shot TypeScript Prompt Formula — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). A reusable prompt formula to hand an AI
// coding agent to ship a clean, zero-bug TypeScript app in one shot.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate for this bounty: the entry must be a single line of 1 to 1000
// characters. These bounds are named so the check below reads as the rule
// itself rather than a pair of magic numbers.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const LINE =
  "You are a senior TypeScript engineer building <APP> in one pass. Use strict mode, no any/unknown casts, and exhaustive types; handle every error with Result types and user-facing messages, never silent catches. Write Vitest tests for every public function, then run tsc --noEmit, eslint, and vitest until all pass. Before calling it done, show the failing-to-passing test log, the clean build output, and a 5-line summary of what changed; if any check fails, fix it and rerun the full loop.";

// Count characters the way the gate does: spread the string so astral
// symbols count once, not as two UTF-16 code units.
function charCount(text: string): number {
  return [...text].length;
}

function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

// Refuse to write anything the gate would reject, instead of silently
// producing a losing entry.
function validateEntry(text: string): void {
  const length = charCount(text);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`line is ${length} characters, not ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (!isSingleLine(text)) {
    throw new Error("line must be a single line, no line breaks");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(text: string): void {
  validateEntry(text);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  // Read the file back: a truncated or failed write must fail loudly here
  // instead of silently submitting a broken entry.
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the validated line after writing");
  }
}

writeEntry(LINE);
