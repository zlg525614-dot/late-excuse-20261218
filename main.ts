import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH: string = "/output/entry.txt";
const OUTPUT_MODE: number = 0o644;
const MIN_CHARS: number = 1;
const MAX_CHARS: number = 160;
const LINE_BREAK_PATTERN: RegExp = /[\r\n\u2028\u2029]/;

const ENTRY: string =
  "Meet ExcuseMe, the one-tap app that turns lateness into literature: 'Sorry I'm late, my GPS took the scenic route through my past decisions.' Try it free!";

function countCharacters(text: string): number {
  let count: number = 0;
  for (const _ of text) {
    count += 1;
  }
  return count;
}

function validateEntry(text: string): void {
  if (!text.isWellFormed()) {
    throw new Error("Invalid entry: text must be well-formed UTF-8.");
  }
  const trimmed: string = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Invalid entry: text must not be empty or whitespace-only.");
  }
  if (trimmed !== text) {
    throw new Error("Invalid entry: text must not have leading or trailing whitespace.");
  }
  if (LINE_BREAK_PATTERN.test(text)) {
    throw new Error("Invalid entry: text must be a single line without line breaks.");
  }
  const charCount: number = countCharacters(text);
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `Invalid entry: expected ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}.`,
    );
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8", mode: OUTPUT_MODE });
  chmodSync(OUTPUT_PATH, OUTPUT_MODE);
}

main();
