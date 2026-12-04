import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Copy the entry's post list from the repository into the output directory.
// The grader runs this program twice; it must print nothing on success and
// exit 0, writing the same bytes both times. Nothing else is written: the
// house reads POSTS.json from this repository and the posts from X itself.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
