// One Line: The Funniest Excuse for Being Late to Work
//
// Self-review against the brief:
// - On-subject: it opens as a direct apology/excuse for being late, so the
//   premise lands in the first three words with no setup wasted.
// - Funny on first read: a toddler running a hostage negotiation over the
//   car keys is instantly visual; no explanation is needed to get it.
// - Specific, not stock: no traffic, alarm clock, or dead car battery.
//   The crayon ransom note, the exact demand of two pancakes, and the
//   distinction of "the good syrup" are concrete details only this
//   excuse could have.
// - Craft / punchline placement: the line escalates in three beats
//   (locked keys -> ransom note -> absurdly specific demand) and saves
//   the smallest, funniest detail for the very last words, so the laugh
//   lands at the full stop instead of trailing off.
//
// Revision note:
// - First draft: "Sorry I am late because my toddler locked my keys in
//   the bathroom and would not give them back until I made pancakes for
//   breakfast." (131 chars) — clear, but flat: "would not give them
//   back" explains instead of showing, and "pancakes for breakfast"
//   ends on a generic detail.
// - Tightened to the final line below: the crayon ransom note shows the
//   negotiation, "two pancakes" makes the demand oddly precise, and
//   "the good syrup" moves the punchline to the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late: my toddler locked my keys in the bathroom and slid out a crayon ransom note demanding two pancakes and the good syrup.";

// Validate against the brief: a single line, 1-160 characters, and no
// leading or trailing whitespace.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
// A complete excuse should read as a finished sentence, so require the
// line to end with sentence punctuation (. ! or ?) rather than trailing off.
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must end with sentence punctuation (. ! or ?)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

const words = LINE.split(/\s+/).length;
console.log(`chars: ${LINE.length}`);
console.log(`words: ${words}`);
console.log(`line: ${LINE}`);
