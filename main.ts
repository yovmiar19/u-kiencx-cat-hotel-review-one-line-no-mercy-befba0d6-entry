import { mkdirSync, writeFileSync } from "node:fs";

// Writes exactly one line (1-159 chars, no newline) to /output/entry.txt.
// Node 22, stdlib only, no network at runtime.


const LINE =
  "Staff closes 'The Lap' without warning — no notice, no alternative seating, just a laptop where the amenity was. 1/5.";

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`Line must be 1-159 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
