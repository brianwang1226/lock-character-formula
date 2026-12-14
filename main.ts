// Lock the Character, Lock the Look — entry for make.fun
// Gate 1-1000 chars; dense numbered formula, target band 500-650.
// Original hero: Bram, a square paper-crane postman.
// Covers anchors, shot slots, continuity, voice, finish, fixes.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "1. Bram, paper-crane postman: ivory body, ink-blue cap,",
  "red stamp on left wing, twine belt, 2 heads tall.",
  "Sheet: front/side/back, 6 expressions, #F7F0DC/#1D3557/#C0392B.",
  "2. Shot: [Bram+verb+place]+[35mm eye level]+[window light]",
  "+[paper-cut]+NEG: extra wings, new hat, text.",
  "3. Lock: seed 90210, attach sheet each render, LoRA 0.65,",
  "same cap/stamp/belt; match last frame before each cut.",
  "4. Voice: one dry baritone, 150wpm, lines <9 words,",
  "lip-sync visemes, room tone, music -20dB, rustle per beat.",
  "5. Finish: denoise, upscale 2x, 24>30fps, fix flicker,",
  "1080p H.264. 6. Stamp, cap, voice or wings drifted?",
  "Re-render that shot only.",
].join(" ");

const cap = 1000;
const size = [...formula].length;
if (size < 500 || size > 650) {
  throw new Error(`formula must be 500-650 chars, got ${size}`);
}
if (formula.includes("\n")) {
  throw new Error("formula must stay on one line");
}

const folder = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), formula, "utf8");

const back = readFileSync(join(folder, "entry.txt"), "utf8");
if (back !== formula) {
  throw new Error("entry.txt does not match the formula text");
}
