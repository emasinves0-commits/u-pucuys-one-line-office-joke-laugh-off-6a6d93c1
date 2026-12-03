// One-Line Office Joke Laugh-Off entry.
// Writes the joke to $MAKEFUN_OUTPUT_DIR/entry.txt (UTF-8, 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const jokeParts: string[] = [
  "My out-of-office reply started answering emails so authoritatively",
  "that my manager requested its badge and references.",
];

const joke: string = jokeParts.join(" ");
const charCount = [...joke].length;

if (charCount < 1 || charCount > 200) {
  throw new Error(`entry length ${charCount} outside 1..200`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, joke, "utf8");
console.log(`wrote entry.txt (${charCount} chars) to ${outPath}`);
