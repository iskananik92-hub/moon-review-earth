import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Three stars: for four billion years I dragged your tides until six-hour days became twenty-four — I gave you time, and you wasted it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
