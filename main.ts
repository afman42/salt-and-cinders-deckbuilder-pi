import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  if (output === root || root.startsWith(output + sep) || output.startsWith(join(root, 'game') + sep) || output === join(root, 'game') || output.startsWith(join(root, 'screenshots') + sep) || output === join(root, 'screenshots')) throw new Error('Output must be separate from source game/ and screenshots/.');
  if (!existsSync(join(root, 'game/index.html'))) throw new Error('Missing game/index.html.');
  const shots = readdirSync(join(root, 'screenshots')).filter(n => !n.startsWith('.'));
  if (shots.length < 3 || shots.length > 4) throw new Error(`Expected 3–4 screenshots; found ${shots.length}.`);
  for (const name of shots) {
    const path = join(root, 'screenshots', name);
    if (!/\.(png|jpe?g)$/i.test(name) || !statSync(path).isFile()) throw new Error(`Invalid screenshot: ${name}`);
    const bytes = readFileSync(path);
    if (bytes.length <= 20480 || bytes.length > caps.screenshots.max_bytes) throw new Error(`${name}: ${bytes.length} bytes; expected >20 KiB and ≤256 KiB.`);
    if (name.endsWith('.png') && !bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) throw new Error(`${name}: invalid PNG signature.`);
  }
  mkdirSync(output, { recursive: true });
  cpSync(join(root, 'game'), join(output, 'game'), { recursive: true });
  cpSync(join(root, 'screenshots'), join(output, 'screenshots'), { recursive: true });
  const dossier = buildDossier(output, caps);
  writeFileSync(join(output, 'dossier.json'), dossier);
  console.log(`Dossier ready: ${join(output, 'dossier.json')} (${dossier.byteLength} bytes); ${shots.length} screenshots.`);
} catch (error) {
  console.error(`Cannot build Salt & Cinders dossier: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
