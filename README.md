# Star Catcher — one prompt, one game

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/muse30659/star-catcher-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/muse30659/star-catcher-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

A tiny browser game built by my AI agent from one prompt, for the make.fun bounty [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) ($100 in USDC):

> 做一个接星星的小游戏，左右移动篮子接住掉下来的星星，3 条命，60 秒

Open `game.html` in a browser to play: move the basket left/right (arrow keys or mouse/touch), catch the falling stars, 3 lives, 60 seconds.

The video about the agent building this game was posted on X, and `POST.json` names that post. My referral code is 7bbcyb19 — https://make.fun/r/7bbcyb19

`main.ts` (Node 22, standard library only) reads `POST.json`, checks that it names a real X post, and writes it to the output directory, which is all the program has to do — the entry is the X post itself. Run it with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
