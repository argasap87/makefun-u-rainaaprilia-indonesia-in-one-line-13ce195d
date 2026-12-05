import { writeFileSync, mkdirSync } from "node:fs";

const MAX_ENTRY_CHARS = 280;
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

const ENTRY_TEXT =
  "Stand at Mount Bromo before dawn, clove-scented air on your face, and watch the crater fill with a pink sea of cloud — then try to care about your return flight.";

if (ENTRY_TEXT.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `Entry is ${ENTRY_TEXT.length} characters, exceeding the ${MAX_ENTRY_CHARS}-character limit.`,
  );
}

if (ENTRY_TEXT.includes("\n")) {
  throw new Error("Entry must be a single line with no newline characters.");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_TEXT);
