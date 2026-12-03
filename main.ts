// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (grader: /output/entry.txt; local fallback: ./output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The hotel advertised an ocean view; the ocean was three bus rides away, and the bus stopped every two minutes so more shouting locals could board. One star — I have slept in asteroid craters with better service.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
