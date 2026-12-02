import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I was locked out by my own front door, which has started asking for a password I never set.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveFromScriptDir(p: string): string {
  return isAbsolute(p) ? p : resolve(scriptDir, p);
}

function resolveOutputPath(): string {
  const makefunOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunOutputDir) {
    return join(resolveFromScriptDir(makefunOutputDir), "entry.txt");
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
