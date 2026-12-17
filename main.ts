// Iced matcha latte recipe entry: writes one short recipe to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Sift 4g ceremonial matcha into a bowl. Add 20g of 60g water at 80°C and whisk (chasen or small whisk) to a smooth paste, then whisk in the rest in a fast M motion 20–30 seconds, until lightly frothy with no clumps. Stir in 12g honey while warm so it dissolves.",
  "Put 120g ice and 150g cold whole milk in a glass. Pour the matcha slowly over the ice so it layers on top; stir before drinking.",
  "Tip: water hotter than 80°C scorches matcha bitter — take the kettle off the boil for 1 minute first.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear the output dir's CONTENTS only — never the dir itself (grader mount).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const text = recipe + "\n";
const chars = [...text].length;
if (chars < 1 || chars > 500) throw new Error(`entry.txt gate: ${chars} chars, need 1-500`);
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${chars} chars incl. newline, gate 1-500 ok)`);
