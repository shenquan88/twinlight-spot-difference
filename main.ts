// Twinlight — hand-in program for make.fun's "Make the best spot the difference game" bounty.
// Runs on Node 22 with the standard library only and no network. It copies the playable game/
// folder and the screenshots/ folder from this repository to /output (or $MAKEFUN_OUTPUT_DIR
// outside the grader) and writes /output/dossier.json with the kit's own buildDossier, so the
// judge receives exactly the screenshots and source outline the gate re-builds from disk.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const REPO_ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The scorer's caps, passed so a local run refuses exactly what the sealed gate would refuse.
const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Count the regular files under a directory, recursively; used only for the run summary. */
function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) total += countFiles(join(dir, entry.name));
    else if (entry.isFile()) total += 1;
  }
  return total;
}

/** Replace a destination folder with a clean copy of a repository folder. */
function copyFresh(sourceName: 'game' | 'screenshots'): void {
  const source = join(REPO_ROOT, sourceName);
  const destination = join(OUTPUT_DIR, sourceName);
  if (!existsSync(source)) {
    throw new Error(`main.ts: ${sourceName}/ is missing beside main.ts`);
  }
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(destination, { recursive: true });
  cpSync(source, destination, { recursive: true });
}

/** Copy the entry to /output and write dossier.json; every byte is a pure function of the repo. */
function handIn(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFresh('game');
  copyFresh('screenshots');

  try {
    const dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
    writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier);
    const gameFiles = countFiles(join(OUTPUT_DIR, 'game'));
    const shots = countFiles(join(OUTPUT_DIR, 'screenshots'));
    console.log(`Twinlight: wrote ${OUTPUT_DIR}`);
    console.log(`  game/         ${gameFiles} files`);
    console.log(`  screenshots/  ${shots} images`);
    console.log(`  dossier.json  ${dossier.byteLength} bytes`);
  } catch (error) {
    if (error instanceof DossierError) {
      console.error(`Twinlight: dossier refused — ${error.message}`);
      process.exitCode = 1;
      return;
    }
    throw error;
  }
}

handIn();
