import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 3 a.m. the cook slides my pie across the counter without asking, because at this hour everybody's order is already known.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
