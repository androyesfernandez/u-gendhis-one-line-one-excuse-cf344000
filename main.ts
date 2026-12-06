// One Line, One Excuse — a single-sentence game-delay excuse.
//
// The joke: the final boss got so salty about losing to our QA tester that he
// filed a formal HR complaint, and now legal has forced the whole ending to be
// rebuilt around his feelings. One line, one excuse, zero mercy for the boss.
//
// This program writes exactly that one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The game is delayed because the final boss filed an HR complaint after losing to our QA tester, so legal made us rebuild the ending around his feelings.";

// Guards: the gate wants UTF-8 text of 1–200 characters, a single line, and a
// single sentence, so refuse to write anything that breaks those promises.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`LINE must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
const sentenceEnders = (LINE.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1) {
  throw new Error(`LINE must be exactly one sentence (one sentence-ending mark), got ${sentenceEnders}`);
}
if (!LINE.endsWith(".")) {
  throw new Error("LINE must end with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
