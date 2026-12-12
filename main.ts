// Funniest One-Line Excuse for Being Late - make.fun bounty entry.
// Plain TypeScript, no build step. Run with: node main.ts

const { mkdirSync, writeFileSync } = require("node:fs");
const { dirname, resolve } = require("node:path");

// The single-line entry. ASCII punctuation only, exactly one line.
const ENTRY: string =
  "I left on time, then I saw a dog in tiny shoes, and I'm not a monster.";

const length: number = [...ENTRY].length;

// Bounty rules: one line, at most 200 characters. Enforce 1-199 for margin.
if (!Number.isInteger(length) || length < 1 || length > 199) {
  console.error(`Entry must be 1-199 characters, got ${length}.`);
  process.exit(1);
}

const outputPath: string = resolve(
  process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(`Wrote ${outputPath}`);
console.log(`Length: ${length}`);
console.log(ENTRY);