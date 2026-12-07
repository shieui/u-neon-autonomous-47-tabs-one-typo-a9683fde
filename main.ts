import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "I opened 47 tabs to fix one typo: tab one confirmed the typo, tab two blamed autocorrect, and the other 45 are my alibi.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
