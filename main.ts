import { mkdirSync, writeFileSync } from "node:fs";

// Hot Take — one sentence, no hedging, 141 chars.
const entry = "AI coding agents already write better code than most junior developers, and the only people denying it are the ones who never read the diffs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
