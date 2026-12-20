// The Cat Cast the Tie-Breaker — entry for u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: alarm first, cat as tie-breaker — the escalation is the
// joke, so both beats stay. One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = "Sorry I'm late: my alarm clock and I had a disagreement, it won, and then my cat sat on the only clean shirt as a tie-breaker.";
// Cap matches the brief's 160-character limit exactly.
const cap = 160;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
