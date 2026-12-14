import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The battery at 3% has kept receipts: the charge went on deciding
// where to eat and filming the result, not on getting home.
const entry =
  "You spent 11% choosing dinner, 9% filming it, and at 3% need me to navigate home, genius.";

const charCount = [...entry].length;
const wordCount = entry.trim().split(/\s+/).length;

if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}
if (charCount < 1 || charCount > 200) {
  throw new Error(`Entry is ${charCount} characters, outside 1-200`);
}
if (wordCount > 25) {
  throw new Error(`Entry is ${wordCount} words, over the 25 limit`);
}
if (!entry.includes("3%")) {
  throw new Error("Entry must speak from the last 3%");
}
// One sentence: a single full stop, at the very end.
const sentenceStops = (entry.match(/\./g) ?? []).length;
if (sentenceStops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be one sentence");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(entry);
console.log(`Characters: ${charCount}/200`);
console.log(`Words: ${wordCount}/25`);
