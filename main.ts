import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3%. You spent me filming your cat ignoring you for 11 minutes, then texted 'omw' from the couch. The cat has boundaries; you have notifications.";

const words = line.trim().split(/\s+/).filter(Boolean);
if (line.length < 1 || line.length > 200) {
  throw new Error(`battery verdict must fit 1-200 characters, but this draft has ${line.length}`);
}
if (words.length > 25) {
  throw new Error(`battery verdict must stay within 25 words, but this draft has ${words.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`saved the battery verdict to /output/entry.txt (${line.length} chars, ${words.length} words, inside both limits)`);
console.log(line);
