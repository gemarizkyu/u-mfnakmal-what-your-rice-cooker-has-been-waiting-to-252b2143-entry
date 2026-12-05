// What Your Rice Cooker Has Been Waiting to Say
// make.fun bounty: u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// The entry is one fixed line, written in the rice cooker's own voice after
// years on the counter. It is written exactly as-is to <output>/entry.txt,
// so both grading runs produce the same bytes: no randomness, no clock,
// no network, no model call, no input file. The line is 122 characters,
// inside the gate's 1 to 140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You measure the water with your finger, then lift my lid to check — I have one button, and somehow I'm the unreliable one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
