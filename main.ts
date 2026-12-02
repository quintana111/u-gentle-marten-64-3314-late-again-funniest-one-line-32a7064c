// Late Again: Funniest One-Line Excuse
//
// Writes a single straight-faced excuse for being late to work to
// entry.txt: the narrator was locked out by their own front door,
// which has started asking for a password nobody ever set.
// Uses only the Node.js standard library. The output is exactly one
// line of UTF-8 text with no trailing newline, so every run writes
// the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "I was locked out by my own front door, which has started asking for a password I never set.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveFromScriptDir(p: string): string {
  return isAbsolute(p) ? p : resolve(scriptDir, p);
}

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) {
    return join(resolveFromScriptDir(makefunDir), "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return resolveFromScriptDir(outputPath);
  }

  const arg = process.argv[2];
  if (arg) {
    if (arg.endsWith(".txt")) {
      return resolveFromScriptDir(arg);
    }
    return join(resolveFromScriptDir(arg), "entry.txt");
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
