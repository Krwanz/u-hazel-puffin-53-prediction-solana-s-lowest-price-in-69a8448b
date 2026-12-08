// Prediction: Solana's Lowest Price in the Next 24 Hours
// make.fun bounty u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
//
// Writes one line to /output/entry.txt: a single predicted lowest SOL price
// in USD for the next 24 hours, plus a few words on why.
//
// The call is baked into the program: the grading sandbox has no network, so
// the price read behind it was taken live before the build (Binance SOL/USDT
// ~$60.68 at 2026-12-08 18:58 UTC; 24h low $58.58; Dec 7 low $58.94;
// Dec 6 low $56.49; SOL down ~18% over 7 days). The program itself is fully
// deterministic: same bytes out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// One exact number, no range, no hedge — plus a concrete reason anchored on
// the levels the live tape actually printed: Dec 7 low $58.94, Dec 6 low
// $56.49. The call sits between them: SOL breaks the Dec 7 low and the
// week-long slide carries it toward the Dec 6 base before buyers step in.
const ENTRY =
  "$57.42 — SOL breaks Dec 7's $58.94 low as the 7-day slide extends toward the Dec 6 $56.49 base.";

// Gate self-check (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 180 characters, not only white space, on a single line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry violates the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
