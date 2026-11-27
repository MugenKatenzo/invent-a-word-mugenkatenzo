import { mkdirSync, writeFileSync } from "node:fs";

// Entry for a make.fun one-line bounty: writes the entry line to /output/entry.txt.
const LINE =
  "pregret (n.): the regret you feel in advance for something you are about to do anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
