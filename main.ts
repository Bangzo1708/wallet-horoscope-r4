// Wallet Horoscopes for Next Week — ronde 4 (rebuild)
// One line, at most 20 words: next week's horoscope for a crypto wallet.
// The program writes the chosen horoscope line to /output/entry.txt.
// Deterministic: the same line on every run, no input, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

// Chosen line (variant C — the wallet reads YOU, not the market):
// "Next week your wallet predicts: you'll check it 40 times, change
//  nothing, and call that a strategy."
// 17 words, 99 characters, one line. The twist is the inversion of the
// usual horoscope: instead of the stars predicting the wallet, the wallet
// predicts its owner's week — checking the balance forty times, changing
// nothing, and dignifying that with the word "strategy". Painfully true
// of a real wallet's week, and repeatable to a friend in one breath.
const LINE =
  "Next week your wallet predicts: you'll check it 40 times, change nothing, and call that a strategy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check (same limits the sealed scorer enforces): UTF-8 text of
// 1 to 140 characters, one line, at most 20 words. Fail loudly here rather
// than shipping an entry the gate would refuse.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, gate allows 1-140`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (words > 20) {
  throw new Error(`entry is ${words} words, gate allows at most 20`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
