// Drama Queen Houseplant — v3 entry (last-will angle).
// Reads the one-line complaint from line.txt (resolved relative to this
// script file, never the working directory) and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Writes nowhere else; the output
// directory is never deleted, only created if missing.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;
const OUTPUT_NAME = "entry.txt";

function scriptDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function loadLine(): string {
  const raw = readFileSync(join(scriptDir(), "line.txt"), "utf8");
  return raw.replace(/\r?\n$/, "").trim();
}

function checkSingleLine(line: string): void {
  if (/\n/.test(line) || /\r/.test(line)) {
    throw new Error("line must be a single line");
  }
}

function checkNotBlank(line: string): void {
  if (!line.trim()) {
    throw new Error("line must not be only whitespace");
  }
}

function checkLine(line: string): string {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  checkSingleLine(line);
  checkNotBlank(line);
  return line;
}

function outputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  return outDir;
}

function main(): void {
  const line = checkLine(loadLine());
  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_NAME);
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
