import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function loadLine(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(scriptDir, "line.txt"), "utf8");
  const line = raw.replace(/\r?\n$/, "").trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 chars, got ${line.length}`);
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), loadLine() + "\n", "utf8");
}

main();
