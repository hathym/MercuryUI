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
  if (existsSync(join(pkgDir, 'package.json.js'))) {
    throw new Error('Tarball leak regression: private workspace package.json.js must not be published.');
  }

  for (const rel of [
    'index.js',
    'experimental/index.js',
    'button/Button.css',
    'gallery/swiper.css',
    'tokens.css',
    'styles.css',
    'types/index.d.ts',
    'types/experimental/index.d.ts',
  ]) {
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
    import '@mercuryui/ui/tokens.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    createRoot(document.body).render(h('button', null, 'Open'));
  `);
  const btnAutoCss = await buildVirtual(`
    import '@mercuryui/ui/tokens.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    import { Button } from '@mercuryui/ui';
    createRoot(document.body).render(h(Button, null, 'Open'));
  `);
  const btnLegacyCss = await buildVirtual(`
    import '@mercuryui/ui/tokens.css';
    import '@mercuryui/ui/styles.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    import { Button } from '@mercuryui/ui';
    createRoot(document.body).render(h(Button, null, 'Open'));
  `);
  const gallery = await buildVirtual(`
    import '@mercuryui/ui/tokens.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    import { CarouselGallery } from '@mercuryui/ui';
    createRoot(document.body).render(h(CarouselGallery, { images: [] }));
  `);
  const imageZoom = await buildVirtual(`
    import '@mercuryui/ui/tokens.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    import { ImageZoom } from '@mercuryui/ui';
    createRoot(document.body).render(h(ImageZoom, { src: '', alt: 'Preview' }));
  `);
  const experimental = await buildVirtual(`
    import '@mercuryui/ui/tokens.css';
    import { createRoot } from 'react-dom/client';
    import { createElement as h } from 'react';
    import { StretchableButton } from '@mercuryui/ui/experimental';
    createRoot(document.body).render(h(StretchableButton, null, 'Pull'));
  `);

  const jsGzip = (out) => out.filter((f) => f.type === 'chunk').reduce((n, f) => n + gzipSync(f.code).length, 0);
  const cssGzip = (out) => out.filter((f) => f.type === 'asset' && f.fileName.endsWith('.css')).reduce((n, f) => n + gzipSync(f.source).length, 0);
  const cssText = (out) => out.filter((f) => f.type === 'asset' && f.fileName.endsWith('.css')).map((f) => String(f.source)).join('\n');

  const btnDeltaJs = jsGzip(btnAutoCss) - jsGzip(base);
  const btnDeltaCss = cssGzip(btnAutoCss) - cssGzip(base);
  const btnLegacyCssTotal = cssGzip(btnLegacyCss);
  const galleryCssDelta = cssGzip(gallery) - cssGzip(base);
  const expDeltaJs = jsGzip(experimental) - jsGzip(base);
  const expDeltaCss = cssGzip(experimental) - cssGzip(base);

  const btnCode = btnAutoCss.filter((f) => f.type === 'chunk').map((f) => f.code).join('\n');
  const btnCss = cssText(btnAutoCss);
  const galleryCss = cssText(gallery);
  const imageZoomCode = imageZoom.filter((f) => f.type === 'chunk').map((f) => f.code).join('\n');
  const imageZoomCss = cssText(imageZoom);

  console.log(`Published Button (auto CSS) delta: +${btnDeltaJs} JS / +${btnDeltaCss} CSS gzip bytes`);
  console.log(`Published Button (legacy styles.css) total CSS: ${btnLegacyCssTotal} gzip bytes`);
  console.log(`Published CarouselGallery delta CSS: +${galleryCssDelta} gzip bytes`);
  console.log(`Published @mercuryui/ui/experimental StretchableButton delta: +${expDeltaJs} JS / +${expDeltaCss} CSS gzip bytes`);

  if (/swiper/i.test(btnCode)) {
    throw new Error('Tree-shaking regression: importing Button from published package pulled in Swiper JS.');
  }
  if (/swiper/i.test(imageZoomCode) || /\.swiper\b/i.test(imageZoomCss)) {
    throw new Error('Tree-shaking regression: importing ImageZoom pulled in Swiper.');
  }
  if (/\.swiper\b/i.test(btnCss)) {
    throw new Error('CSS tree-shaking regression: importing Button pulled in Swiper CSS.');
  }
  if (btnDeltaJs > 12000) {
    throw new Error(`Tree-shaking regression: published Button JS delta ${btnDeltaJs} gzip bytes exceeds 12000 limit.`);
  }
  if (btnDeltaCss <= 0 || btnDeltaCss > 4000) {
    throw new Error(`CSS tree-shaking regression: published Button CSS delta ${btnDeltaCss} gzip bytes out of bounds (1..4000).`);
  }
  if (!btnCss.includes('._button_') || !btnCode.includes('_button_')) {
    throw new Error('CSS Module integrity regression: Button class hash mismatch between JS and CSS.');
  }
  if (!/\.swiper\b/i.test(galleryCss)) {
    throw new Error('CarouselGallery did not pull in Swiper CSS when split CSS is enabled.');
  }
  if (btnLegacyCssTotal <= btnDeltaCss) {
    throw new Error('Legacy @mercuryui/ui/styles.css appears empty or incomplete.');
  }

  const dts = readFileSync(join(pkgDir, 'types', 'index.d.ts'), 'utf8');
  if (!dts.includes('./experimental/index.js')) {
    throw new Error('Release declaration index.d.ts does not reference ./experimental/index.js');
  }
  if (!dts.includes('getMercuryThemeInitScript') && !dts.includes('./theme/Theme.js')) {
    throw new Error('Release declaration index.d.ts is missing theme exports.');
  }

  console.log('Release tarball smoke test passed.');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
