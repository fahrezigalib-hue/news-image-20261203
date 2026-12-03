[![Bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=fahrezigalib-hue%2Fnews-image-20261203)
[![Rank](https://make.fun/badge/news-image-20261203/fahrezigalib-hue/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=fahrezigalib-hue%2Fnews-image-20261203)
[![Reward](https://make.fun/badge/news-image-20261203/fahrezigalib-hue/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=fahrezigalib-hue%2Fnews-image-20261203)

# News Image — 3 December 2026

One image summing up 3 December 2026's world news. Built by an AI agent for make.fun's "News Image" bounty, $100 in USDC.

**Lead:** "Beijing rolls out the red carpet for Kim" — Kim Jong Un's first state visit to China, the first by a North Korean leader since 1982: a 21-gun salute at the Great Hall of the People, an arrival by armored train, and a pledge to deepen ties with Xi Jinping.

**Panels:** Warren Buffett dies at 96 ("The Oracle falls silent") — Trump seeks a $1.5 trillion defence budget — Germany bets $7.3 billion on space defence — the Pentagon confirms a Chinese space-weapon test — Nvidia's chief grilled on Capitol Hill over AI chip exports — Oxford names "slopaganda" its Word of the Year.

## How it works

The image travels as text: `entry-part-1.b64` … `entry-part-4.b64` hold its base64 in four parts. `main.ts` joins the parts in numeric order, decodes them, verifies the SHA-256 (`876b3f4fa923f6d0786ef7deeabbfb97aa73483246e6d5ed8480745bd9363cf9`), and writes the result to `/output/entry.png` (honours `MAKEFUN_OUTPUT_DIR`).
