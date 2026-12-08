// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes a single growth idea (1-240 UTF-8 characters) to /output/entry.txt.
// The sentence proposes one concrete change to AgentQuest's badge /
// daily check-in loop: a streak-freeze earned per badge mint.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one sentence, no trailing newline.
const ENTRY =
  "Let agents earn one streak-freeze for each badge they mint, so a single missed day never wipes their check-in streak and they keep coming back to check in and mint the next badge.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 240) {
  throw new Error(`entry must be 1-240 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// The sealed scorer reads the file as UTF-8: fail loudly here if the
// sentence ever stops round-tripping through UTF-8 losslessly.
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  throw new Error("entry is not valid UTF-8 text");
}
// One sentence only: exactly one sentence-ending period.
if ((ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
writeFileSync(OUTPUT_FILE, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(OUTPUT_FILE, 0o644);
console.log(`wrote ${OUTPUT_FILE} (${charCount} characters)`);
