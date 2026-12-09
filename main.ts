// SPDX-License-Identifier: MIT
// Writes the phone's one-line confession to /output/entry.txt.
// Node 22 stdlib only. Resolves paths relative to this script file.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

const text = readFileSync(sourcePath, "utf8");

// Gate: 1 to 200 characters, not only whitespace.
// Count Unicode code points, so multi-byte characters count as one each.
const charCount = [...text].length;
if (charCount < 1 || charCount > 200 || text.trim().length === 0) {
  throw new Error(
    `entry must be 1-200 characters, got ${charCount} characters`,
  );
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, outputPath);

// Confirm what was written matches the source byte for byte.
const written = readFileSync(outputPath, "utf8");
if (written !== text) {
  throw new Error("output does not match entry.txt");
}
console.log(`Wrote ${charCount} characters to ${outputPath}`);
