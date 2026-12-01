# Cat Hotel Review: One Line, No Mercy

[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/Junior-Coding-ID/cat-hotel-review-one-line/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/Junior-Coding-ID/cat-hotel-review-one-line/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

One-line cat hotel review for the make.fun bounty
[Cat Hotel Review: One Line, No Mercy](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6).

## Entry (FINAL LOCK — 111 chars / 111 bytes, gate 1–159)

> Five-star bed, one-star staff: he moved my sunbeam, sat in my chair, then billed me in cuddles. Staying anyway.

## How it works

`main.ts` (Node only, no Deno APIs) writes exactly that one line — no
trailing newline — to `<OUTPUT_DIR>/entry.txt`. The output dir comes from
the `OUTPUT_DIR` env var (absolute path), or falls back to `/output`.
All paths are absolute via `import.meta.url`; nothing is resolved from
the working directory. A gate check inside `main.ts` refuses to write
unless the line is 1–159 chars, a single line, and ASCII-only.

## Run

```sh
node main.ts                 # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts
```

## Test

```sh
node test-entry.mjs
```

Runs `main.ts` twice from cwd `/` into two different absolute output
dirs and asserts: exit 0, byte-identical output, 111 bytes / 111 chars,
exactly one line, no trailing newline, ASCII only, plus a scan of
`main.ts` for forbidden patterns (`process.cwd`, `__dirname`, `argv`,
`rmSync`, `exec(`, `spawn(`, `fetch(`, `Deno.`).

## Repo

Owner/repo: [Junior-Coding-ID/cat-hotel-review-one-line](https://github.com/Junior-Coding-ID/cat-hotel-review-one-line)
