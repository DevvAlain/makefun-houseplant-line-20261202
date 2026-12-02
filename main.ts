// Entry for make.fun's "The Houseplant's Complaint, One Line" bounty
// (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb).
// Writes the one houseplant text message, and nothing else, to /output/entry.txt.
// The line, 17 words: a week of thirst, answered with a deadpan will —
// the rain inherits everything, the neglectful owner only gets the pot.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Seven days without water. My roots drafted a will; the rain inherits everything, you get the pot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
