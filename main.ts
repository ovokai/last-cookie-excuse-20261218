// Last Cookie Excuse — one funny line, at most 120 characters.
// The excuse: Santa already breaks in, judges everyone, and expects
// free cookies every year, so taking the last one first is fair.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Better me than Santa: he breaks in every year, judges us all, and still expects free cookies.";

// Guard the contest rules locally: one line, plain text, <= 120 chars.
if (line.length > 120 || /[\r\n]/.test(line)) {
  throw new Error(`Invalid entry line: ${line.length} characters`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
// Clear only the contents, never the output directory itself; make
// leftovers writable first so a repeat run cannot fail on permissions.
for (const name of readdirSync(outDir)) {
  const stale = join(outDir, name);
  try {
    chmodSync(stale, 0o644);
  } catch {
    // Directories or already-gone entries: removal below still applies.
  }
  rmSync(stale, { recursive: true, force: true });
}

const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);

console.log(`Wrote ${line.length} characters to ${target}`);
