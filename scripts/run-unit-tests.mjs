import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'vite';

const testDir = resolve('tests/unit');
const files = readdirSync(testDir).filter((f) => f.endsWith('.test.ts')).sort();
if (files.length === 0) throw new Error('No unit test files found in tests/unit.');

const tmp = mkdtempSync(join(tmpdir(), 'mercury-unit-'));
try {
  const outFiles = [];
  for (const file of files) {
    const { output } = await build({
      configFile: false,
      logLevel: 'error',
      resolve: {
        alias: {
          '@mercuryui/ui': resolve('packages/ui/src/index.ts'),
        },
      },
      build: {
        write: false,
        ssr: join(testDir, file),
        rolldownOptions: {
          external: (id) => id.startsWith('node:'),
          output: { format: 'es' },
        },
      },
    });
    const chunk = output.find((o) => o.type === 'chunk');
    const outPath = join(tmp, file.replace(/\.ts$/, '.mjs'));
    writeFileSync(outPath, chunk.code);
    outFiles.push(outPath);
  }
  execFileSync(process.execPath, ['--test', ...outFiles], { stdio: 'inherit' });
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
