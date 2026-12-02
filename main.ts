import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no input, no randomness, no network. Every run writes
// the exact same single warning-label line (no trailing newline) to
// /output/entry.txt. The line is 95 characters, inside the gate of 1-180
// characters and at most 25 words (19 words).
const LINE =
  "WARNING: Will tell the waiter 'you too' when told to enjoy the meal, then relive it for a week.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry length ${LINE.length} outside the 1-180 char gate`);
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("entry exceeds the 25-word limit");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
