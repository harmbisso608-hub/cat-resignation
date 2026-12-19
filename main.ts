// The cat's formal resignation from living with its human.
// The brief asks for 25 words or fewer; the gate allows 1 to 200 chars.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Corporate memo language from an animal that pays no rent: belly-touch
// "violations", sunbeam "allocation", and the closing twist that the
// human was the one being supervised all along. Signed simply "Cat."
// because a surname would be beneath the author.
const line =
  "Memorandum: I resign over chronic belly-touch violations and subpar sunbeam allocation. Good luck without supervision. Cat.";

const words = line.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`resignation is ${words} words, brief allows 25`);
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`resignation is ${line.length} chars, gate allows 1-200`);
}
if (line.includes("\n")) {
  throw new Error("the resignation must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the memo we sent");
}
console.log(`cat resignation verified: ${words}/25 words, ${line.length}/200 chars`);
