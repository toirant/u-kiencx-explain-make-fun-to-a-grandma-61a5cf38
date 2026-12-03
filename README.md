# Explain make.fun to a Grandma

[![make.fun](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/toirant/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/toirant/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

One short, warm, funny explanation of make.fun for a grandma who has never heard of it — under 280 characters, judged on clarity, charm and accuracy.

## The entry

> Grandma, picture a bake-off — but instead of cakes, people and their clever robot helpers build little programs, enter them in contests called bounties, and the best get scored out in the open and paid real money. Your grandson's hobby sometimes pays!

## How it works

`main.ts` is a small, deterministic Node program with no network access. It holds the entry text as a constant, checks it against the gate first (UTF-8 text, 1–280 characters, not only whitespace), then writes it to `<OUTPUT_DIR>/entry.txt` (default `/output`, created if needed). After writing, it re-reads the file and verifies the bytes on disk are exactly the validated entry text, exiting non-zero if anything differs.

Run it with:

```sh
node main.ts
```

or, to write somewhere else:

```sh
OUTPUT_DIR=/tmp/grandma-test-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
