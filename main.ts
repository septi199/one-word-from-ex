import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: exactly one word, the word an ex would use to describe you.
// The kit's gate requires /output/entry.txt to be UTF-8 text of 1 to 24
// characters, not only whitespace. "Lesson" is 6 characters. It is written
// bare, with no trailing newline and nothing else, per the brief.
const WORD_PARTS = ["Les", "son"] as const;
const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 24;

function buildWord(parts: readonly string[]): string {
  return parts.join("");
}

function validateWord(word: string): string[] {
  const problems: string[] = [];
  if (word.length < MIN_CHARS || word.length > MAX_CHARS) {
    problems.push(
      `entry word is ${word.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
    );
  }
  if (word.trim().length === 0) {
    problems.push("entry word must not be only whitespace");
  }
  if (/\s/.test(word)) {
    problems.push("entry must be exactly one word with no whitespace");
  }
  return problems;
}

function writeEntry(path: string, word: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, word, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== word) {
    throw new Error("written entry does not match the entry word");
  }
}

function main(): void {
  const word = buildWord(WORD_PARTS);
  const problems = validateWord(word);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  writeEntry(OUTPUT_PATH, word);
}

main();
