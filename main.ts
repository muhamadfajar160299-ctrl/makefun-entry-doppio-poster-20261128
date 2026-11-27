// Entry point for the Doppio poster entry.
//
// Its whole job: copy POST.json from the repository root into the
// output directory the environment names, byte for byte, and stay
// quiet about it. No network, no clock, nothing outside the repo.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Resolve both sides to absolute paths first, so the copy always runs
// between the repository root and the named output directory, wherever
// the process was started from.
const source = join(repoRoot, "POST.json");
const target = join(outDir, "POST.json");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
