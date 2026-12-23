import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Slide a 3-minute poached egg onto cool garlicky yogurt, spoon over sizzling paprika butter, and drag warm toast through the runny yolk: smoky-tangy Turkish cilbir in five minutes.";

const length = [...line].length;
if (length < 1 || length >= 180) {
  throw new Error(`entry must be under 180 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
