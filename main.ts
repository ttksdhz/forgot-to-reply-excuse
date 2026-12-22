import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const generatorPath = fileURLToPath(new URL("./generator.js", import.meta.url));
const { generateEntry } = require(generatorPath) as {
  generateEntry: () => string;
};

function validateEntry(value: unknown): string {
  if (typeof value !== "string") {
    throw new Error("Entry must be a string.");
  }
  if (value.length < 1 || value.length > 200) {
    throw new Error(
      `Entry must be between 1 and 200 characters; got ${value.length}.`,
    );
  }
  if (/[\r\n]/.test(value)) {
    throw new Error("Entry must be a single line.");
  }
  return value;
}

const entry: string = validateEntry(generateEntry());

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
console.log(entry);
