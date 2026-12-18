import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH: string = "/output/entry.txt";
const MIN_LENGTH: number = 1;
const MAX_LENGTH: number = 160;

const ENTRY: string =
  "Meet ExcuseMe, the one-tap app that turns lateness into literature: 'Sorry I'm late, my GPS took the scenic route through my past decisions.' Try it free!";

function validateEntry(text: string): void {
  if (!text.isWellFormed()) {
    throw new Error("Entry must be well-formed UTF-8 text");
  }
  const charCount: number = [...text].length;
  if (charCount < MIN_LENGTH || charCount > MAX_LENGTH) {
    throw new Error(
      `Entry length must be between ${MIN_LENGTH} and ${MAX_LENGTH} characters, got ${charCount}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not consist only of whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("Entry must be a single line with no line breaks");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8", mode: 0o644 });
  chmodSync(OUTPUT_PATH, 0o644);
}

main();
