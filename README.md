# Star Catcher — one prompt, one game

A tiny browser game built by my AI agent from one prompt:

> 做一个接星星的小游戏，左右移动篮子接住掉下来的星星，3 条命，60 秒

Open `game.html` in a browser to play: move the basket left/right (arrow keys or mouse/touch), catch the falling stars, 3 lives, 60 seconds.

This repository is the entry for the make.fun bounty "The agent builds a game from one prompt" (post-x-the-agent-builds-a-game-from-20261201-0800). The video about the agent building this game was posted on X, and `POST.json` names that post.

`main.ts` (Node 22, standard library only) copies `POST.json` to `/output/POST.json`, which is all the program has to do — the entry is the X post itself.
