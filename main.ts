// Your Instant Noodles' One-Line Yelp Review of Your Life Choices — make.fun entry.
//
// This program writes one Yelp-style review, spoken by a single pack of
// instant noodles, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The review rates the person who keeps boiling it at 2am: third packet
// this week, unwashed mug, assignment due at nine — one star, and the
// punchline re-reads the review: the noodle deserved a bowl and got a
// deadline instead.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The noodle's review, in three beats: two stars, and both are for the
// seasoning — then the night itself (boiled at 2 a.m. for the third time
// this week, same unwashed mug, assignment due at nine), then the turn:
// the noodle came out al dente, and the owner's life did not.
const REVIEW_LINE =
  "Two stars, and both are for the seasoning. Boiled at 2 a.m. for the third time this week, in the same unwashed mug, by a man with an assignment due at nine. I was al dente. His life is not.";

// The gate only accepts a single line of 1 to 199 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// The brief asks for a star rating worked into the voice and one concrete
// detail from that particular night. The review must carry both, or it is
// a whine instead of a Yelp review.
const STAR_WORDS = ["star", "stars"];
const NIGHT_DETAILS = ["2 a.m.", "third time", "unwashed mug", "nine"];

function hasLineBreak(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function hasStarRating(line: string): boolean {
  const lower = line.toLowerCase();
  return STAR_WORDS.some((word) => lower.includes(word));
}

function hasNightDetail(line: string): boolean {
  return NIGHT_DETAILS.some((detail) => line.includes(detail));
}

function checkReviewLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`review line is ${length} characters, not 1-199`);
  }
  if (hasLineBreak(line)) {
    throw new Error("review line must be a single line, no line breaks");
  }
  if (!hasStarRating(line)) {
    throw new Error("review line must work a star rating into the voice");
  }
  if (!hasNightDetail(line)) {
    throw new Error("review line must name one concrete detail from the night");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeReviewEntry(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the review line");
  }
}

function main(): void {
  checkReviewLine(REVIEW_LINE);
  const entryPath = writeReviewEntry(REVIEW_LINE);
  verifyWrittenEntry(entryPath, REVIEW_LINE);
}

main();
