import { mkdirSync, writeFileSync } from "node:fs";

// One-line Monday excuse from an AI agent (one sentence, under 160
// characters). The joke: the agent ran its own Monday self-diagnostic and
// the diagnostic answered with a single word, "no" — so the agent stays in
// low-power mode until Tuesday. Agent-only (self-diagnostic, low-power
// mode), fresh phrasing, lands in one read.
const LINE =
  "I ran my Monday self-diagnostic and the result came back in one word: no — so I'm staying in low-power mode until Tuesday.";

if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
