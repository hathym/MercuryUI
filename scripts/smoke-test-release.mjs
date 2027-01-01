import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

const workspace = fileURLToPath(new URL('../', import.meta.url));
const uiPkg = JSON.parse(readFileSync(join(workspace, 'packages', 'ui', 'package.json'), 'utf8'));
const tarball = join(workspace, `mercuryui-ui-${uiPkg.version}.tgz`);

if (!existsSync(tarball)) {
  throw new Error(`Tarball not found at ${tarball}. Run "npm run pack:release --workspace @mercuryui/ui" first.`);
}

const temp = mkdtempSync(join(tmpdir(), 'mercuryui-smoke-'));
try {
  const pkgRoot = join(temp, 'unpacked');
  mkdirSync(pkgRoot, { recursive: true });
  execFileSync('tar', ['-xzf', tarball, '-C', pkgRoot], { stdio: 'inherit' });
  const pkgDir = join(pkgRoot, 'package');
  const manifest = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));

  for (const key of ['.', './experimental', './tokens.css', './styles.css']) {
    if (!manifest.exports?.[key]) {
      throw new Error(`Missing required export "${key}" in release package.json`);
    }
  }
  for (const rel of ['index.js', 'experimental/index.js', 'tokens.css', 'styles.css', 'types/index.d.ts', 'types/experimental/index.d.ts']) {
    if (!existsSync(join(pkgDir, rel))) {
      throw new Error(`Missing expected release artifact "${rel}"`);
    }
  }

  // Ensure peer/runtime dependencies resolve inside the extracted tarball consumer directory.
  const depDir = join(pkgRoot, 'node_modules');
  mkdirSync(join(depDir, '@base-ui'), { recursive: true });
  const linkType = process.platform === 'win32' ? 'junction' : 'dir';
  for (const dep of ['react', 'react-dom', 'swiper']) {
    symlinkSync(join(workspace, 'node_modules', dep), join(depDir, dep), linkType);
  }
  symlinkSync(join(workspace, 'node_modules', '@base-ui', 'react'), join(depDir, '@base-ui', 'react'), linkType);

  const scopeDir = join(depDir, '@mercuryui');
  mkdirSync(scopeDir, { recursive: true });
  symlinkSync(pkgDir, join(scopeDir, 'ui'), linkType);

  async function buildVirtual(code) {
    const id = 'virtual:mercury-smoke';
    const { output } = await build({
      configFile: false,
      root: pkgRoot,
      logLevel: 'error',
      plugins: [{
        name: 'mercury-smoke',
        resolveId(source) { if (source === id) return `${id}.js`; },
        load(source) { if (source === `${id}.js`) return code; },
      }],
      build: { write: false, rolldownOptions: { input: id } },
    });
    return output;
  }

  const base = await buildVirtual(`
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    createRoot(document.body).render(h('button', null, 'Open'));
  `);
  const consumer = await buildVirtual(`
    import '@mercuryui/ui/tokens.css';
    import '@mercuryui/ui/styles.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    import { Button } from '@mercuryui/ui';
    createRoot(document.body).render(h(Button, null, 'Open'));
  `);
  const experimental = await buildVirtual(`
    import '@mercuryui/ui/tokens.css';
    import '@mercuryui/ui/styles.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    import { StretchableButton } from '@mercuryui/ui/experimental';
    createRoot(document.body).render(h(StretchableButton, null, 'Pull'));
  `);

  const jsGzip = (out) => out.filter((f) => f.type === 'chunk').reduce((n, f) => n + gzipSync(f.code).length, 0);
  const cssGzip = (out) => out.filter((f) => f.type === 'asset' && f.fileName.endsWith('.css')).reduce((n, f) => n + gzipSync(f.source).length, 0);

  const btnDeltaJs = jsGzip(consumer) - jsGzip(base);
  const btnCss = cssGzip(consumer);
  const expDeltaJs = jsGzip(experimental) - jsGzip(base);
  const consumerCode = consumer.filter((f) => f.type === 'chunk').map((f) => f.code).join('\n');

  console.log(`Published Button delta: +${btnDeltaJs} JS / ${btnCss} CSS gzip bytes`);
  console.log(`Published @mercuryui/ui/experimental StretchableButton delta: +${expDeltaJs} JS gzip bytes`);

  if (/swiper/i.test(consumerCode)) {
    throw new Error('Tree-shaking regression: importing Button from published package pulled in Swiper.');
  }
  if (btnDeltaJs > 12000) {
    throw new Error(`Tree-shaking regression: published Button JS delta ${btnDeltaJs} gzip bytes exceeds 12000 limit.`);
  }
  if (btnCss <= 0) {
    throw new Error('Published styles.css / tokens.css produced empty CSS output.');
  }

  const dts = readFileSync(join(pkgDir, 'types', 'index.d.ts'), 'utf8');
  if (!dts.includes('./experimental/index.js')) {
    throw new Error('Release declaration index.d.ts does not reference ./experimental/index.js');
  }

  console.log('Release tarball smoke test passed.');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
