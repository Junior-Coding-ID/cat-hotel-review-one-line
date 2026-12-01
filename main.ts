// Cat Hotel Review: One Line, No Mercy — entry writer (clean-room rebuild).
// Writes exactly one line, no trailing newline, to <OUTPUT_DIR>/entry.txt.
// The output dir comes from the OUTPUT_DIR env var (absolute), or /output.
// Every path here is absolute; nothing is resolved from the working dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// FINAL LOCK — single line, 111 chars / 111 bytes, gate 1-159. Do not change.
const FINAL_LINE: string =
  "Five-star bed, one-star staff: he moved my sunbeam, sat in my chair, then billed me in cuddles. Staying anyway.";

// Absolute dir of this script, from its own module URL (never the cwd).
const SCRIPT_DIR: string = dirname(fileURLToPath(import.meta.url));

// Absolute output dir: env var wins; a relative env value resolves
// against this script's own dir; otherwise fall back to /output.
function resolveOutputDir(): string {
  const fromEnv: string | undefined = process.env.OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return isAbsolute(fromEnv) ? fromEnv : resolve(SCRIPT_DIR, fromEnv);
  }
  return "/output";
}

// Gate check: the line must be 1-159 chars, a single line, ASCII only.
// Fails loudly instead of writing a line the gate would reject.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error(`entry line must be 1-159 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  for (let i = 0; i < line.length; i++) {
    if (line.charCodeAt(i) >= 128) {
      throw new Error("entry line must be ASCII only");
    }
  }
}

// Write the single locked line, exactly as-is, with no trailing newline.
function main(): void {
  validateLine(FINAL_LINE);
  const outDir: string = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FINAL_LINE, "utf8");
}

main();
