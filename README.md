# Prediction: Solana's Lowest Price in the Next 24 Hours

[![Prediction: Solana's Lowest Price in the Next 24 Hours](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Krwanz/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/rank.svg)](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Krwanz/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/reward.svg)](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

Entry for the [Prediction: Solana's Lowest Price in the Next 24 Hours](https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b) bounty on make.fun.

## The call

**$57.42 — SOL breaks Dec 7's $58.94 low as the 7-day slide extends toward the Dec 6 $56.49 base.**

One exact number, no range, no hedge, anchored on levels the tape actually
printed. SOL was trading ~$60.68 (Binance SOL/USDT, 2026-12-08 18:58 UTC)
after a ~18% slide over 7 days and ~31% over the month, with the Dec 7 low
at $58.94 and the Dec 6 low at $56.49. The call: the slide breaks the Dec 7
low and carries SOL toward the Dec 6 base before buyers step in.

## How it works

`main.ts` (Node 22+, no dependencies, no network) writes the one-line call to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when the harness sets
it). The output is fully deterministic — the same bytes on every run — and
self-checks the bounty gate (1–180 characters, single line, not blank) before
writing.

```sh
node main.ts
cat /output/entry.txt
```
