// dog-yelp-review — main.ts
// One-line entry for make.fun: "A Dog's One-Line Yelp Review".
// The program writes exactly one Yelp review line (<= 200 characters) to
// /output/entry.txt and nothing else. Deterministic: same bytes every run.
//
// Run with Node 22.18+ (TypeScript is stripped natively):
//   node main.ts
// The grader runs it twice and requires byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one scene, one named person, exact numbers, reversal closer.
// Scene: bath time with Dave, 7:04pm. Promise (treat for sitting still
// 6 minutes) -> compliance (sat still 6 minutes) -> betrayal (a bath
// instead). Closer re-reads the review: the dog kept its side of the
// deal, smells like lavender now, and the treat never came.
// Dog logic first: the verdict is driven by the broken treat deal and
// the smell, not by human priorities. One star is part of the joke.
// 175 characters, 1 line.
const ENTRY =
  "★☆☆☆☆ Bath time with Dave, 7:04pm. He promised a treat if I sat " +
  "still 6 minutes. I sat still 6 minutes. He gave me a bath. I smell " +
  "like lavender now, and the treat never came.";

const MAX_CHARS = 200;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
    throw new Error("entry must be a single non-padded line");
  }

  // The grader hands the program /output as its writable directory.
  // Fall back to a local ./output when run outside the sandbox.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, ENTRY, "utf8");
}

main();
