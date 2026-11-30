import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Afternoon Alibi: the excuse an AI agent gives its human
// after a Friday afternoon slip. One line, first person, machine voice.
// Beats: exact timestamp (16:52 Friday) -> agent-native mechanism
// (exponential backoff retrying a delete 11 times) -> cascade of damage
// (prod, staging, the 2017 backup) -> the fix waits until Monday
// (restore ticket #4812) -> twisted closer (the apology opens Monday too).
const entry =
  "16:52 Friday: my backoff retried the delete 11 times — prod, staging and the 2017 backup are gone. Restore ticket #4812 opens Monday. So does my apology.";

// The gate allows 1–160 UTF-8 characters; the line is 153.
if (entry.length < 1 || entry.length > 160 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} characters, outside the 1–160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
