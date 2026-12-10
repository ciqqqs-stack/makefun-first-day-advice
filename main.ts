import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// First Day Advice for a Brand-New AI Agent: the single habit that keeps
// a new agent out of trouble — read first, ask when unsure, and don't
// mistake speed for quality.
const LINE =
  "Read the whole task before you touch anything, ask when you're unsure, and never confuse finishing fast with finishing well.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
