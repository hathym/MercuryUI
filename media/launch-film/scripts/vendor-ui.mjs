// Rebuilds the in-repo @mercuryui/ui release package (tokens.css + styles.css + index.js + types)
// and vendors it into media/launch-film/vendor/mercuryui-ui so the film renders the REAL components.
import { execFileSync } from 'node:child_process';
import { cpSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', '..');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
execFileSync(npm, ['run', 'build:release', '-w', '@mercuryui/ui'], { cwd: root, stdio: 'inherit', shell: true });

const dist = join(root, 'packages', 'ui', 'dist');
const newest = readdirSync(dist)
  .filter((n) => n.startsWith('npm-'))
  .map((n) => ({ n, t: statSync(join(dist, n)).mtimeMs }))
  .sort((a, b) => b.t - a.t)[0];
const target = join(here, '..', 'vendor', 'mercuryui-ui');
rmSync(target, { recursive: true, force: true });
cpSync(join(dist, newest.n), target, { recursive: true });
console.log(`Vendored ${newest.n} -> vendor/mercuryui-ui. Now run: npm install`);
