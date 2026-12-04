// The Router's Alibi — entry 2.
// A one-liner in the voice of a WiFi router, explaining why it dropped
// the connection at the worst possible moment: a job interview.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry I dropped you mid-interview \u2014 you called me 'just the WiFi' in front of your boss. I have feelings, and one of them is spite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
void here;

// The gate only accepts 1-140 characters, so refuse to write a bad line.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, must be 1-140`);
}

const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort on some filesystems.
}
