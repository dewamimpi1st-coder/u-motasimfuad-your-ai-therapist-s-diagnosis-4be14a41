/**
 * Your AI Therapist's Diagnosis — make.fun bounty entry.
 *
 * Writes exactly one line (max 200 characters): the diagnosis an AI
 * therapist hands its human. The patient suffers from chronic
 * main-character syndrome — and the sting lands at the end, when the
 * diagnosis reveals everyone else in his life is the main character too.
 *
 * Node 22, standard library only. Deterministic, no network, no input:
 * the entry text is a constant below, guarded by a length gate and a
 * read-back check.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one line, one sentence, 127 characters.
const ENTRY =
  "Diagnosis: chronic main-character syndrome, complicated by the fact that everyone else in your life is also the main character.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Count characters as code points, so any non-ASCII text is measured
  // the way a reader counts it, not by UTF-16 code units.
  const length = [...ENTRY].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Entry length ${length} is outside the allowed range ${MIN_LENGTH}-${MAX_LENGTH} characters.`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  // Read back and verify the file holds exactly the entry, byte for byte.
  // Comparing byte length as well as text catches any encoding surprise.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error(
      `Read-back mismatch: file holds ${[...written].length} characters ` +
        `(${Buffer.byteLength(written)} bytes) instead of the entry's ` +
        `${length} characters (${Buffer.byteLength(ENTRY)} bytes).`,
    );
  }

  console.log(`Wrote ${length}-character entry to ${OUTPUT_PATH}`);
}

main();
