// Nusantara in Numbers — hand-in program.
// The site itself lives in app/ as plain static files. This program's only
// task is delivery: mirror the site and its screenshots into the output
// folder, then ask the vendored dossier builder to summarise that folder
// into dossier.json for the judge.

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Work out where this file sits, because every source path is relative to
// the repository root rather than to wherever the caller happens to run us.
function repoRoot(): string {
  const selfUrl = new URL('.', import.meta.url);
  return fileURLToPath(selfUrl);
}

// The grader mounts a writable folder and points us at it through the
// environment; a plain local run falls back to the conventional location.
function outputRoot(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : '/output';
}

// Make sure a folder exists before anything is copied into it.
function ensureFolder(folder: string): void {
  fs.mkdirSync(folder, { recursive: true });
}

// Copy one named folder from the repository into the output folder.
// Screenshots are optional in principle, so a missing folder is skipped
// instead of aborting the whole hand-in; the site folder is not optional.
function publishFolder(root: string, target: string, name: string, required: boolean): void {
  const source = path.join(root, name);
  if (!fs.existsSync(source)) {
    if (required) throw new Error(`missing required folder: ${name}`);
    return;
  }
  const destination = path.join(target, name);
  ensureFolder(destination);
  fs.cpSync(source, destination, { recursive: true });
}

function main(): void {
  const root = repoRoot();
  const target = outputRoot();

  ensureFolder(target);
  publishFolder(root, target, 'app', true);
  publishFolder(root, target, 'screenshots', false);

  // Limits mirror the scorer's gate: the text cap decides how much source
  // the dossier embeds, while the remaining caps make this program refuse
  // exactly the oversized entries the scorer would refuse anyway.
  const gateCaps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  };

  const dossierBytes = buildDossier(target, gateCaps);
  fs.writeFileSync(path.join(target, 'dossier.json'), dossierBytes);
}

main();
