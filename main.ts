// One-Line Language Roast — entry program.
//
// Writes exactly one line (103 characters) to /output/entry.txt.
// No relative writes, no deletion of the output directory itself:
// the grader sandbox mounts /output and may be read-only elsewhere,
// so everything goes to the absolute /output path only.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "TypeScript is JavaScript with a lawyer: it won't stop the crash, it just makes you sign a waiver first.";

// The gate: 1–160 UTF-8 characters, not only whitespace. Fail loudly
// rather than writing an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1–160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
