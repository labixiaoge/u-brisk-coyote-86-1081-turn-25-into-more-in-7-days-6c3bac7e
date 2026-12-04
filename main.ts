// Turn $25 Into More in 7 Days: One Line
// Entry program (program/v1 harness): writes the one-line plan to /output/entry.txt.
// Deterministic: no randomness, no timestamps, no environment-dependent output.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters, not only
// whitespace — checked here so a bad line fails loudly instead of silently.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Spend $25: $12 rake, $5 bags, $8 flyers. Monday knock on doors offering $20 leaf cleanups, one yard a day, 5 days = $100; no taker by noon, offer a $10 sweep-and-bag and move to the next street.";

if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-240 non-blank`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(ENTRY);
