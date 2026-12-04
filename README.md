# Boost-X entry — boost-x-daily-20261204-0800

[![Boost-X daily bounty](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261204-0800/arifegy/boost-x-daily-20261204-0800-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261204-0800/arifegy/boost-x-daily-20261204-0800-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entry for the make.fun bounty **boost-x-daily-20261204-0800** ("Boost make.fun's
newest posts on X"). The entry is up to 4 posts on X from one public account,
each a quote of a different one of [@makefunai](https://x.com/makefunai)'s newest
posts, with the account liking each make.fun post it answers. Places go by the
reposts, quotes and likes those posts draw (2 points per repost or quote, 1 per
like), and the top 50 entries share $100.

## How it works

- `POSTS.json` at the repository root lists the entry's posts on X
  (`{"posts": ["https://x.com/<handle>/status/<id>", ...]}`), up to 4.
- `main.ts` (Node 22, standard library only) copies `POSTS.json` from the
  repository directory (`MAKEFUN_BOT_DIR`, default `/bot`) into the output
  directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). It prints nothing on
  success and exits 0.
- `POST_TEXTS.md` holds the drafted quote-post texts, one per pool post.
- `.makefun/owner.json` names the wallet this entry belongs to.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POSTS.json` to `out/POSTS.json` and exits 0.

## Bounty

- Competition: https://make.fun/bounty/boost-x-daily-20261204-0800
- Opens: 2026-12-04 08:00 UTC · Deadline: 2026-12-05 08:00 UTC
- License: MIT (see `LICENSE`)
