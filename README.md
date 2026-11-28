# News Image — Friday, 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/renimarisca/makefun-news-image-27-v2/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/renimarisca/makefun-news-image-27-v2/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One image that sums up the world's news of **Friday, 27 November 2026** —
"THE DAILY GLOBE", a broadsheet poster designed as HTML/CSS and captured as
a screenshot of its render, then read and checked word by word. No external
images, no web fonts, no network: every graphic on the page is inline SVG
or CSS.

## The day, in five stories

1. **Russian flotilla turns back after warship sunk in Libya** — arms
   convoys for Libya reversed after sea drones sank the corvette Merkury at
   Benghazi on 22 Nov; a second flotilla turned near Sicily, a third paused
   off Algeria.
2. **US trade gap hits $149.5bn as AI lifts imports** — the goods deficit
   widened 10.7% in October, the widest since March 2025; imports hit a
   record $365.3bn, exports $215.8bn.
3. **NASA to grow first space crops on station** — Ohalo III, a prototype
   growth chamber, flies on the NG-25 cargo mission, set to launch on
   29 November; 11,000 lb of cargo.
4. **African coastal cities are sinking** — Alexandria sinks 6 mm a year
   and Lagos 5 mm, a Science Advances study finds; 7 million people face
   flood risk by 2050.
5. **New Zealand hung at 65 of 130 seats** — the ruling coalition is one
   seat short of a majority; newcomer Opportunity, with 7 seats, holds the
   balance of power.

Plus a "By The Numbers" ticker: +20.1% China factory profits in October ·
123 deaths in the Kenya cult verdict · 2 OPEC founders the US pressed to
quit · 170 votes that made Mashaba mayor of Johannesburg.

## Design

"5 Full Stories + 4-Stat Ticker" on a warm broadsheet palette
(#F7F4EF paper, white cards, crimson + navy accents). Every text on the
page is at least 15.5px so the image reads at a glance; headlines are wire
copy (actor + action + outcome + number), no hype words, no exclamation
marks. All facts verified from wire sources on 27 November 2026; no
26 November event is presented as a 27 November story.

## Run

`main.ts` (Node 22, standard library only) validates `entry.png` (PNG
magic, at most 1 MiB, at most 1024x1024) and copies it to the output
directory. Copying the same file twice writes byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png — 1024x1024, deterministic, byte-identical every run
```

## Bounty

[news-image-20261127 on make.fun](https://make.fun/bounty/news-image-20261127)
