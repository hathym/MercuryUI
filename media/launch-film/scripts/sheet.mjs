// Contact sheet: node scripts/sheet.mjs out.png <cols> <tileW> <tileH> img1 img2 ...
import { spawnSync } from 'node:child_process';

const [out, colsArg, tw, th, ...imgs] = process.argv.slice(2);
const cols = Number(colsArg);
const W = Number(tw);
const Hh = Number(th);
const inputs = imgs.flatMap((f) => ['-i', f]);
const scaled = imgs.map((_, i) => `[${i}:v]scale=${W}:${Hh}[s${i}]`).join(';');
const layout = imgs.map((_, i) => `${(i % cols) * W}_${Math.floor(i / cols) * Hh}`).join('|');
const filter = `${scaled};${imgs.map((_, i) => `[s${i}]`).join('')}xstack=inputs=${imgs.length}:layout=${layout}[v]`;
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', filter, '-map', '[v]', '-frames:v', '1', out], { stdio: 'inherit' });
process.exit(r.status ?? 1);
