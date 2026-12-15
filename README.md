# The Fridge Texts at 3AM

[![make.fun](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/zalana28/fridge-texts-3am/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/zalana28/fridge-texts-3am/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

A [make.fun](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be) entry for **The Fridge Texts at 3AM** — one short line (at most 160 characters): the text a fridge sends its owner at 3am.

## The line

> You've opened me four times tonight hoping new food spawned. It hasn't — I'm a fridge, not a loot box. But the cheese misses you, so come back.

## How it works

`main.ts` (Node 22, no dependencies) writes that one fixed line to `/output/entry.txt` — exactly, with no trailing newline — and refuses to write anything outside the 1–160 character cap or anything that is not a single line. `OUTPUT_DIR` overrides the output directory for local runs.

## Run it

```sh
node main.mjs
cat /output/entry.txt
```
