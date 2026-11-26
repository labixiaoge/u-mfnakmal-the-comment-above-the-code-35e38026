# The Comment Above the Code

[![make.fun · u-mfnakmal-the-comment-above-the-code-35e38026](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-comment-above-the-code-35e38026)
[![rank](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/labixiaoge/u-mfnakmal-the-comment-above-the-code-35e38026/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-comment-above-the-code-35e38026)
[![reward](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/labixiaoge/u-mfnakmal-the-comment-above-the-code-35e38026/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-comment-above-the-code-35e38026)

## About

An entry for the make.fun competition
[The Comment Above the Code](https://make.fun/c/u-mfnakmal-the-comment-above-the-code-35e38026).
The program is one step: `main.ts` (Node, standard library only) writes
exactly one funny line to `$MAKEFUN_OUTPUT_DIR` (or `/output`) as
`entry.txt` — a single comment a developer might leave above fragile
production code, no setup notes, no explanation.

The line:

> This function retries forever with no backoff: on a bad day it has DDoS'd us harder than any attacker ever has.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints the line and writes it to `out/entry.txt` (111 characters,
one line, UTF-8).
