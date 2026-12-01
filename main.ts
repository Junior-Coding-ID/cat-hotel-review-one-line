// Cat Hotel Review: One Line, No Mercy — make.fun entry.
// A single-line hotel review in a cat's voice, written to /output/entry.txt.
// The sealed scorer reads that file: UTF-8 text, 1 to 159 characters,
// exactly one line, not whitespace only. Runs on Node 22+; plain
// JavaScript syntax inside a .ts wrapper, so no build step is needed.
//
// FINAL LOCK F1 (parent decision, 1 Dec 2026 ~21:57 WIB) — 111 characters,
// 111 bytes UTF-8, one line, ASCII only. Parent chose F1 over ChatGPT's F3:
// Gemini's blind duel put F1 first in both rounds (46/50 vs F3 43/50),
// and F3's joke engine was already mapped in the crowd-map, while F1's
// sunbeam freshness risk was checked moderate-low (no identical entry
// sentence found anywhere). F1 won the coordinator duel 5-0 against the
// other finalists and both simulated enemy champions.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One line, 111 characters. Do not change a single character.
const ENTRY =
  "Five-star bed, one-star staff: he moved my sunbeam, sat in my chair, then billed me in cuddles. Staying anyway.";

function outDir() {
  const override = process.env.OUTPUT_DIR;
  if (override !== undefined && override.length > 0) {
    return override;
  }
  return "/output";
}

function checkGate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 159) {
    throw new Error(`gate failed: entry is ${chars} characters, need 1-159`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
  if (text.endsWith("\n")) {
    throw new Error("gate failed: entry must not end with a newline");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("gate failed: entry must be ASCII");
    }
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes !== 111) {
    throw new Error(`gate failed: entry is ${bytes} bytes, need 111`);
  }
}

checkGate(ENTRY);
const dir = outDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
