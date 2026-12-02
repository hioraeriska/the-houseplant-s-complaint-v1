import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE = "The fern got misted. The succulent got misted. I got a pep talk about resilience.";

const ENTRY_FILE = "entry.txt";

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${ENTRY_FILE}`, text + "\n", "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, ENTRY_LINE);
