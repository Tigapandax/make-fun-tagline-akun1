// make.fun entry: one-line tagline (<=100 chars) for
// "One Line, One Week: The make.fun Tagline".
// Gate: the sealed scorer reads /output/entry.txt (UTF-8, 1-100 chars,
// not only whitespace). Printing to stdout alone scores Valid 0, so this
// program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 100;
const raw = readFileSync(new URL("./one-line.txt", import.meta.url), "utf8");
const lines = raw.split("\n").filter((l) => l.length > 0);
if (lines.length !== 1) {
  console.error(`one-line.txt must hold exactly one line, found ${lines.length}.`);
  process.exit(1);
}
const line = lines[0].trim();
if (line.length < 1 || line.length > MAX_CHARS) {
  console.error(`Line is ${line.length} characters, must be 1-${MAX_CHARS}.`);
  process.exit(1);
}
if (!/\S/.test(line)) {
  console.error("Line must not be only whitespace.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length}/${MAX_CHARS} characters to ${join(outDir, "entry.txt")}: ${line}`);
