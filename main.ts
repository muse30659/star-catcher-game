// Star Catcher entry for the make.fun video-on-X bounty.
// The entry itself is the X post: a short video of the agent building
// this game, ending with make.fun's referral end card. This program's
// only job at grading time is to hand the gate the post address:
// it reads POST.json from the repository root, checks that it names
// a real X post, and writes that same file to the output directory
// where the gate reads it. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(botDir, 'POST.json');
const raw = readFileSync(postPath, 'utf8');
const post = JSON.parse(raw) as { url?: unknown };

if (
  typeof post.url !== 'string' ||
  !post.url.startsWith('https://x.com/') ||
  !post.url.includes('/status/')
) {
  console.error(`POST.json does not name an X post: ${post.url}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POST.json'), raw);
console.log(`Star Catcher post handed to the gate: ${post.url}`);
