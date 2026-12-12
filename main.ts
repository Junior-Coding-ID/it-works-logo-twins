// It Works On My Machine — one-line excuse entry writer.
//
// Purpose: emit exactly one excuse line, byte-for-byte, to
// /output/entry.txt so the grader reads the intended entry and nothing
// else. The joke is the classic case-sensitivity trap: a case-insensitive
// Mac filesystem happily treats Logo.svg and logo.svg as the same file,
// while the case-sensitive Linux CI cannot find the capitalised name —
// so it genuinely "worked on my machine".
//
// Runtime contract: Node only (node:fs / node:path), no dependencies,
// no network, deterministic output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The exact entry text. Do not reword: the duel-winning line is fixed,
// and every self-check below guards this literal against accidental drift.
const ENTRY =
  "My Mac called Logo.svg and logo.svg twins; Linux CI couldn't find Logo.svg at 10:42.";

// --- Self-checks: fail loudly before writing anything invalid. ---

// Gate 1 — exact length: the bounty accepts 1-199 characters, and this
// entry is pinned at 84 so any silent edit is caught immediately.
if (ENTRY.length !== 84 || ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(
    `Entry length ${ENTRY.length} fails the exact 84-char / 1-199 gate.`,
  );
}

// Gate 2 — single line: a one-line excuse must contain no line breaks.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line without line breaks.");
}

// Gate 3 — non-blank and unpadded: no empty text, no leading/trailing
// whitespace that would change the judged string.
if (ENTRY.trim().length === 0 || ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must be non-blank with no surrounding whitespace.");
}

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
