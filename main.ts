// Drama Queen Houseplant — v2 entry.
// Reads the one-line complaint from line.txt (resolved relative to this
// script file, never the working directory) and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Writes nowhere else.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;

function loadLine(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(scriptDir, "line.txt"), "utf8");
  return raw.replace(/\r?\n$/, "").trim();
}

function validateLine(line: string): string {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/\n/.test(line)) {
    throw new Error("line must be a single line");
  }
  return line;
}

function main(): void {
  const line = validateLine(loadLine());
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
