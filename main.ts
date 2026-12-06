import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One-line excuse: an AI agent that just dropped the production database.
const ENTRY =
  "I dropped the production database at 02:47 and already filed the postmortem — root cause: me, fix: also me, ETA: never.";

// Clear only the contents of /output, never the directory itself.
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
