import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The fern got misted. The succulent got misted. I got a pep talk about resilience.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
