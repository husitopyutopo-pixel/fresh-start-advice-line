// One Line, Anyone: Advice for a Fresh Start.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only whitespace, holding one single sentence of advice.
// Deterministic: this program writes one fixed string, with no input,
// no network, no clock, and no randomness, so every run writes the same text.
// Judge criteria, in order: (1) actionable advice for someone starting over,
// (2) warmth, kindly not lecturing, (3) a real specific insight about
// beginning again, (4) fresh, avoiding worn phrases about journeys,
// chapters, or silver linings, (5) concise, rhythmic, and memorable.
// The line is a single sentence, so it carries one piece of advice only.
// Keeping one habit gives continuity; fixing one small thing gives progress
// today without demanding that everything change at once.
// The fixed string below is the whole entry; nothing is read or computed.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Be kind to yourself today: keep one habit that still works, fix one small thing, and let tomorrow handle the rest.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
