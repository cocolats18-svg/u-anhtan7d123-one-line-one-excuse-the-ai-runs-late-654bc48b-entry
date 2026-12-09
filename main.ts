import * as fs from "fs";
import * as path from "path";

// Final: one-line excuse from an AI assistant for running late.
// Sharpened the punch: the assistant forgets its own calendar, not just a list.
const line =
  "Sorry I'm late \u2014 I cleared my own cache this morning and had to reintroduce myself to my own calendar.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
