// A Poem for the Last Message You Never Sent
// Writes one original poem to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Drafts (1)

2:13 a.m. The cursor blinks
where your name still sits.
I type I miss you. I delete it.
I type I'm sorry. Delete that too.

The screen goes dark and gives me back
my own face, lit up, mouthing words
to someone who stopped reading
three winters ago.

Somewhere, once, your phone lit up:
typing... typing... typing...
then nothing. You waited a minute.
I know. I counted.

So here it is, at last, unsent:
I never stopped. I just learned
to press delete instead of send -
and call that letting go.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = [...POEM].length;
if (length < 1 || length > 1000) {
  throw new Error(`Poem must be 1-1000 characters, got ${length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
