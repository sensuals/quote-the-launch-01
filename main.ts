// Quote the Launch entry program.
// The whole job: hand the grader the address of our X post.
// POST.json sits next to this file; copy it into the output
// directory byte for byte so two runs write identical output.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(sourceDir, "POST.json"), join(outputDir, "POST.json"));
} catch {
  console.error(`POST.json not found in ${sourceDir}; nothing to hand in.`);
  process.exit(1);
}
