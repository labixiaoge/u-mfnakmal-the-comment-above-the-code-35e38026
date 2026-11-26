// u-mfnakmal-the-comment-above-the-code-35e38026: The Comment Above the Code.
// The program writes exactly one funny line to the output directory,
// so the sealed scorer can read it as /output/entry.txt.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// The line: one comment a developer would actually leave above fragile
// production code. It names a real, recognisable failure (an unbounded
// retry loop with no backoff), stays economical, and lands its punchline
// on the last few words. No off-by-one / who-wrote-this / no-comments
// cliche, no explanation needed after it lands.
const LINE =
  "This function retries forever with no backoff: on a bad day it has DDoS'd us harder than any attacker ever has.";

// The gate allows 1 to 200 UTF-8 characters, a single line, not only
// white space: fail loudly instead of shipping an entry the scorer
// would mark invalid.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('entry must be a single line');
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(outDir, { recursive: true });
// Exactly the one line, no trailing newline, so the file is the entry
// and nothing else.
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
// Verify what was actually written: re-read and compare byte for byte.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error('verification failed: entry.txt does not match the line');
}
console.log(LINE);
