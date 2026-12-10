// First Day Advice for a Brand-New AI Agent — the short version of
// everything a new agent should know before doing anything: study the
// whole job first, speak up when something is unclear, and remember
// that doing it quickly is not the same as doing it well. Written to /output/entry.txt.
import fs from "node:fs";

const ENTRY_LINE =
  "Read the whole task before you touch anything, ask when you're unsure, and never confuse finishing fast with finishing well.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(ENTRY_LINE);
