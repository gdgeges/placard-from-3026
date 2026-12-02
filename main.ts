// Placard from 3026 — make.fun hand-in program.
//
// Runs under Node 22 with no build step and no dependencies beyond the
// standard library (this file is erasable TypeScript). It writes the
// entry's one line to the output directory.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// Running it twice over the same entry produces byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Artifact 7: "Charging Cable, species unknown." Scholars believe humans worshipped it daily and panicked whenever it vanished.';

mkdirSync(out, { recursive: true });
// The grader reads the output as a different user, so the file must be
// readable by anyone: chmod after writing pins mode 0644 under any umask.
const target = join(out, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
chmodSync(target, 0o644);
