// The Hundred-Play Pitch Jam — entry program.
//
// Writes the four-line game pitch for "The Hundredth Floor" to
// /output/entry.txt. The pitch is plain text: exactly four lines
// (Name / Hook / Core loop / Why replay), 83 words, 454 characters,
// no trailing newline. Deterministic: the same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINES = [
  "Name: The Hundredth Floor",
  "Hook: You run the lift in a hotel that rebuilds itself every night, and the guests — all ghosts with somewhere to be — are losing patience.",
  "Core loop: In your first 30 seconds you pick up a ghost, read the floor it wants, and race the lift past corridors that were not there yesterday.",
  "Why replay: 40 hand-made rooms reshuffle nightly, guests arrive in new pairs with new grudges, and the hotel seals any shortcut you use twice.",
];

const OUTPUT = "/output/entry.txt";

function validate(lines: string[]): string {
  if (lines.length !== 4) {
    throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
  }
  const text = lines.join("\n");
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 120) {
    throw new Error(`pitch must be at most 120 words, got ${words}`);
  }
  if (text.length > 800) {
    throw new Error(`pitch must be at most 800 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be blank");
  }
  const hook = lines[1].replace(/^Hook:\s*/, "");
  if ((hook.match(/[.!?]/g) ?? []).length !== 1) {
    throw new Error("hook must be exactly one sentence");
  }
  return text;
}

const text = validate(LINES);
mkdirSync(OUTPUT.slice(0, OUTPUT.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(OUTPUT, text, "utf8");
// Read back and confirm the file holds exactly the validated pitch.
const roundTrip = readFileSync(OUTPUT, "utf8");
if (roundTrip !== text) {
  throw new Error("round-trip check failed: file differs from validated pitch");
}
console.log(`wrote ${text.length} characters to ${OUTPUT}`);
