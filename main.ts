import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Never remove the output directory itself: the grader runs with a
// read-only output parent, so removing it would fail. Create it if it
// is missing and clear only its contents.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

// The whole job: hand POSTS.json, the list of the entry's X posts, to /output.
copyFileSync(join(repoRoot, "POSTS.json"), join(outDir, "POSTS.json"));
