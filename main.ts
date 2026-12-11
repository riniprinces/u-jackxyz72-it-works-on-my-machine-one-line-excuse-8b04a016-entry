// Entry program for the make.fun bounty
// "It Works on My Machine: One Line Excuse".
//
// The program composes one specific confession — the exact cache, the exact
// hour, the exact witness — and writes it, alone, to /output/entry.txt.
// The sealed scorer requires 1-200 UTF-8 characters, so the line is checked
// against that limit before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, assembled from its three incriminating details.
const SETUP = "It works on my machine";
const HOUR = "the demo ran at 3 a.m.";
const CULPRIT = "on a cache from March, with an env var I never committed";
const WITNESS = "while the CEO watched";

const EM_DASH = "\u2014";
const LINE = `${SETUP} ${EM_DASH} because ${HOUR} ${CULPRIT}, ${WITNESS}.`;

const MAX_CHARS = 200;

function writeEntry(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`entry line is ${LINE.length} chars, must be 1-200`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

writeEntry();
