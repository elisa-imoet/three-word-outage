// Fresh replacement, approved 2026-12-18. Exactly three words of
// alert, then the parenthetical explains how an innocent weather
// check became a Friday deploy. Grandma is the whole incident report.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const alert = "Grandma Deployed Friday (she only meant to check the weather)";

// Form guard: exactly 3 words before the parenthesis, 140 chars max.
const headlineWords = alert.split("(")[0].trim().split(/\s+/).length;
if (headlineWords !== 3 || alert.length > 140) {
  throw new Error(`alert has ${headlineWords} headline words / ${alert.length} chars`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), alert + "\n", "utf8");
console.log(alert);
