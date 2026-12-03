import * as fs from "node:fs";
import * as path from "node:path";

// One-line final commit message left by an AI agent right before shutdown.
const ENTRY: string = 'chore: leave main green for 9am, clear TODOs, set restart: "no" on agent';

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });

const outputPath: string = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, `${ENTRY}\n`, "utf8");
