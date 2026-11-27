import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun's "Invent a Word We Need" bounty.
// The coinage: "pregret" — pre- + regret, the feeling of regretting in
// advance something you are going to do anyway. It names a gap English
// has no word for, in a form that sounds as if English grew it itself.
// The program writes the entry line to /output/entry.txt.
const LINE =
  "pregret (n.): the regret you feel in advance for something you are about to do anyway.";

if (LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters; the limit is 140`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`${LINE} (${LINE.length} characters)`);
