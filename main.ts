import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Blacklist pick: the ban is executed, then the human is reclassified as spam.
// Violation 12 at 02:38 is the machine-counted tally; "spam" is the last word that pays.
const LINE = "One star. Violation 12, logged 02:38. I banned my human. I moved him to spam.";
if (LINE.length < 1 || LINE.length > 200) throw new Error("entry must be 1-200 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(out, { recursive: true });
const target = `${out}/entry.txt`;
writeFileSync(target, LINE);
chmodSync(target, 0o644);
