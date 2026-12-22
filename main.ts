import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Crisp one egg in a spoonful of chili crisp until the edges lace, spoon the scarlet oil over the jammy yolk, and mop it all up with hot buttered toast.";

const length = [...line].length;
if (length < 1 || length >= 180) {
  throw new Error(`entry must be under 180 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
