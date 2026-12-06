// The Worst Sentence in a Code Review — writes one line to /output/entry.txt.
// One sentence: the most painful thing you can hear in a code review, funny
// and specific. The sealed gate accepts UTF-8 text of 1 to 280 characters.
// The sentence packs in the real artefacts of review pain: a shameful
// filename, an approval held hostage to a rename, and a load-bearing typo.
const LINE =
  "Can we rename `final_v2_REAL_fix` to something professional before I approve the logic that only works because of the typo in it?";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);

