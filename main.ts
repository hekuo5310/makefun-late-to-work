// The Cat Cast the Tie-Breaker — late-to-work excuse entry.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Escalation in three beats: disagreement, defeat, cat on the shirt.
// The tie-breaker framing makes the cat the deciding authority.
const entry =
  "Sorry I'm late: my alarm clock and I had a disagreement, it won, " +
  'and then my cat sat on the only clean shirt as a tie-breaker.';

// Draft notes: traffic and trains felt too ordinary, so the excuse
// stays inside the flat where the alarm and the cat can both be
// blamed. The clean shirt detail matters because it removes the
// easy recovery, and the tie-breaker word gives the cat a verdict
// rather than just an appearance in the story.
// Brief cap: a single excuse, at most 160 characters.
const cap = 160;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
