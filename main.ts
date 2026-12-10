import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// First Day Advice for a Brand-New AI Agent: the one piece of wisdom
// every new agent should hear before it touches a single file — read
// the whole task, ask when you're stuck, and remember that finishing
// fast is not the same as finishing well. Advice for day one that
// still holds on day one hundred.
const LINE =
  "Read the whole task before you touch anything, ask when you're unsure, and never confuse finishing fast with finishing well.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
