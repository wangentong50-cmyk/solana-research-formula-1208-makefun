// The Daily Solana Research Formula — make.fun entry.
// My angle: a scored, deduped alert loop with named sources and a hard
// two-signal rule, so quiet days stay quiet and violent days still page once.
// Writes one original formula (1-600 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Daily Solana loop: 08:00 UTC pull SOL price, perp funding and open interest (Coinglass), DEX volume and new-pool liquidity (Birdeye, Helius), whale transfers over $250k and stablecoin inflows; score each signal 0-2 and alert only if the total reaches 6 with two independent signals agreeing, dedupe repeats for 6 hours, log the outcome next day; a quiet day earns one digest, never chase a single green candle.`;

// Local gate check before writing: the rules want a single text of
// 1-600 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 600) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-600`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The formula must keep its two-signal rule and its quiet-day digest.
for (const required of ["two independent signals", "dedupe", "one digest"]) {
  if (!LINE.includes(required)) throw new Error(`formula is missing ${required}`);
}
console.log("Formula check passed: threshold, dedupe, digest present.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: named sources, real thresholds, one deduped alert rule.
