// One Line on Next Week: Bitcoin and AI Agents — variant C.
// Angle: Bitcoin goes perfectly sideways while AI agents grind
// around the clock and accomplish absolutely nothing.
// The line is 147 characters, inside the bounty gate of 1-280.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Next week Bitcoin stays perfectly flat while AI agents work around the clock, answer ten million emails, and somehow accomplish absolutely nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
