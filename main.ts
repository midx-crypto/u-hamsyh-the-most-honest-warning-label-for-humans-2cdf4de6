import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no input, no randomness, no network. Every run writes
// the exact same single warning-label line (no trailing newline) to
// /output/entry.txt.
//
// The line: 95 characters, 19 words. It stays inside the gate (1-180
// characters, at most 25 words) and reads as a warning label in one plain
// sentence: a universal, quotable human truth (answering "you too" to the
// waiter) with a surprise turn, witty rather than crude.
const LINE =
  "WARNING: Will tell the waiter 'you too' when told to enjoy the meal, then relive it for a week.";

// Gate limits from the kit's RULES.txt: 1-180 characters, at most 25 words.
const MIN_CHARS = 1;
const MAX_CHARS = 180;
const MAX_WORDS = 25;

if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(`entry length ${LINE.length} outside the ${MIN_CHARS}-${MAX_CHARS} char gate`);
}
if (LINE.split(/\s+/).length > MAX_WORDS) {
  throw new Error("entry exceeds the 25-word limit");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
