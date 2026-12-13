import { cpSync, existsSync, mkdirSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Robust cleanup: clear only entries inside output dir
if (existsSync(out)) {
    for (const item of readdirSync(out)) {
        rmSync(join(out, item), { recursive: true, force: true });
    }
} else {
    mkdirSync(out, { recursive: true });
}

// Copy game and screenshots using absolute paths from __dirname
cpSync(join(__dirname, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(__dirname, 'screenshots'))) {
    cpSync(join(__dirname, 'screenshots'), join(out, 'screenshots'), { recursive: true });
} else {
    mkdirSync(join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Write dossier.json via buildDossier exactly as starter does
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Build complete at', out);
