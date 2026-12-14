import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3%. You spent me filming your cat ignoring you for 11 minutes, then texted 'omw' from the couch. The cat has boundaries; you have notifications.";

const words = line.trim().split(/\s+/).filter(Boolean);
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${line.length}`);
}
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, got ${words.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`entry saved to /output/entry.txt — ${line.length} characters, ${words.length} words`);
console.log(line);
