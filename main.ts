import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Rice cooker, 2026: a lidded electric pot that steamed rice at the press of a single button, clicked once to announce the rice was done, and was then left switched on for the rest of the day, as though the rice might take offence at going cold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
