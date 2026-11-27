# Doppio poster — "It heard everything. It kept nothing."

[![Competition](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/muhamadfajar160299-ctrl/makefun-entry-doppio-poster-20261128/rank.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/muhamadfajar160299-ctrl/makefun-entry-doppio-poster-20261128/reward.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

Entry for the [make.fun competition "Make a Doppio poster, post it on X, win $2"](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

## The poster

`doppio-poster.png` (1600×900, landscape) — a dark plum poster with the
official Doppio logo, and the hook the other leading posts don't own:
**"It heard everything. It kept nothing."** — the audio-never-kept angle.
A sound wave on the right dissolves into dots: sound that vanishes.

Under the hook it says Doppio turns your meeting into notes the second it
ends — in 60+ languages, even Bangla + English in the same sentence — with
no bot joining and no audio stored. Three chips carry the remaining facts:
summary + action items right after, speaker labels, and Ask Doppio with
timestamped answers. The footer notes the free tier (2 hours a month, no
card) and heydoppio.com. Only the facts from the brief are used; MCP is
not shown as free.

## The post

The poster is posted on X from the public account @Carera127 with this text:

> It heard everything. It kept nothing. Doppio turns your meeting into
> notes the second it ends — in 60+ languages, even Bangla + English
> mid-sentence. No bot joins, no audio stored.
>
> AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio
>
> makefun-hammock-yogurt-gate

The post's address goes in `POST.json`.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root into the output directory the environment names, byte for
byte, and prints nothing on success:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
