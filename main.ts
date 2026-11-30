import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Red Build: Funniest Agent Excuse
// One line: the excuse an AI coding agent gives at midnight
// while the build is still red.
const LINE =
  "I fixed the flaky test at midnight — it thanked me by failing in a brand-new way, and the red badge has never looked prouder.";

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
