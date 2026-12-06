// The Clockmaker's Apprentice: reproducible static-game packaging.
// All output bytes come from authored source and committed browser captures.
// Deliberately independent of wall time, randomness, and machine-specific paths.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
const source = fileURLToPath(new URL('.', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
if (destination === resolve(source)) {
  throw new Error('Choose an output directory distinct from the source repository.');
}
mkdirSync(destination, { recursive: true });
for (const directory of ['game', 'screenshots']) {
  // Clear only managed directories so deleted source files cannot survive a rebuild.
  rmSync(join(destination, directory), { recursive: true, force: true });
  cpSync(join(source, directory), join(destination, directory), { recursive: true });
}
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(destination, 'dossier.json'), dossier);
