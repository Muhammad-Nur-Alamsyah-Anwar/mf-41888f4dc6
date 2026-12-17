import { mkdirSync, writeFileSync } from "node:fs";

const MAX = 160;
const candidates = [
  "In 2030, self-driving cars will still circle the block for twenty minutes to avoid parallel parking, and honestly, who can blame them?",
  "In 2030, your self-driving car will still circle the block for twenty minutes rather than parallel park, and honestly, same.",
];
const entry = candidates.find((s) => s.trim().length > 0 && s.length <= MAX);
if (!entry) throw new Error("no valid entry within length cap");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
