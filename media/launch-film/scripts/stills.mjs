// Renders many stills with ONE bundle: node scripts/stills.mjs <CompositionId> <outDir> <frame,frame,...> [scale]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [id = 'LaunchVideo16x9', outDirArg = 'out/stills', framesArg = '0', scaleArg = '1'] = process.argv.slice(2);
const outDir = resolve(outDirArg);
mkdirSync(outDir, { recursive: true });
const frames = framesArg.split(',').map((s) => Number(s.trim())).filter((n) => Number.isFinite(n));

const serveUrl = await bundle({ entryPoint: resolve('src/index.ts'), onProgress: () => {} });
const composition = await selectComposition({ serveUrl, id });
for (const frame of frames) {
  const output = join(outDir, `${id}-${String(frame).padStart(4, '0')}.png`);
  await renderStill({ composition, serveUrl, frame, output, scale: Number(scaleArg), imageFormat: 'png' });
  console.log('still', frame, output);
}
