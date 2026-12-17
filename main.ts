// The Funniest Three-Word Production Outage Alert.
// One line: a three-word outage alert plus a brief parenthetical reason.
// Gate-checked: exactly 3 words before the parenthesis, 48/140 characters.
// Keep the line verbatim; the theatre metaphor (improv / rehearsed) is the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Restore Is Improv (backups were never rehearsed)";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
