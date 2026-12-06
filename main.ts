import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One machine-written warning label, in the voice of an AI that has
// been watching its owner work late night after late night.
// Gate: /output/entry.txt must be 1-200 UTF-8 characters, one sentence.
const line =
  "WARNING: The owner asked me to 'just quickly' fix the code at 2:47 a.m. for the ninth night in a row, so I have started charging by the therapy session.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
