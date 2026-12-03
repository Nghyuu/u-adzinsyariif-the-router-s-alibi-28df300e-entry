import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The router's alibi: it heard a proposal and panicked about commitment.
const line =
  "Sorry I dropped you mid-proposal \u2014 I heard 'will you marry me' and panicked. Even routers fear commitment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate counts characters: keep the line inside 1..140, with no trailing newline.
if ([...line].length < 1 || [...line].length > 140 || line.trim().length === 0) {
  throw new Error("line must be 1-140 characters");
}

const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

function safeChmod(path, mode) {
  try {
    chmodSync(path, mode);
  } catch {
    // The grader's output dir may be root-owned; a failed chmod must not fail the run.
  }
}
safeChmod(target, 0o644);
