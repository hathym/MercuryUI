import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const require = createRequire(import.meta.url);
const workspace = fileURLToPath(new URL('../', import.meta.url));
const ui = join(workspace, 'packages', 'ui');
const source = join(ui, 'src');
const metadata = JSON.parse(await readFile(join(ui, 'package.json'), 'utf8'));
const output = join(ui, 'dist');
await mkdir(output, { recursive: true });
const staging = await mkdtemp(join(output, 'npm-'));
const dependencyNames = [
  ...Object.keys(metadata.dependencies),
  ...Object.keys(metadata.peerDependencies),
];

const versionSource = await readFile(join(source, 'version.ts'), 'utf8');
const versionMatch = versionSource.match(/MERCURY_VERSION\s*=\s*['"]([^'"]+)['"]/);
if (!versionMatch || versionMatch[1] !== metadata.version) {
  throw new Error(
    `packages/ui/src/version.ts (${versionMatch?.[1] ?? 'missing'}) does not match packages/ui/package.json (${metadata.version}).`,
  );
}

await build({
  configFile: false,
  root: ui,
  build: {
    outDir: staging,
    emptyOutDir: false,
    cssCodeSplit: true,
    lib: {
      entry: {
        index: join(source, 'index.ts'),
        'experimental/index': join(source, 'experimental', 'index.ts'),
      },
      formats: ['es'],
    },
    rolldownOptions: {
      external: (id) => dependencyNames.some((name) => id === name || id.startsWith(`${name}/`)),
      output: {
        preserveModules: true,
        preserveModulesRoot: source,
        entryFileNames: '[name].js',
        banner: "'use client';",
      },
    },
  },
});

// Rename pre-compiled *.module.css files to *.css so consumer bundlers do NOT re-process
// them as CSS Modules (which would double-hash selectors or drop bare side-effect imports),
// and attach the import directly to each sibling *.module.css.js class map module.
const allStaged = (await readdir(staging, { recursive: true })).map((name) => name.replaceAll('\\', '/'));
const rawCssFiles = allStaged.filter((name) => name.endsWith('.css')).sort();
const cssFiles = [];

for (const cssRel of rawCssFiles) {
  if (!cssRel.endsWith('.module.css')) {
    cssFiles.push(cssRel);
    continue;
  }
  const plainRel = cssRel.replace(/\.module\.css$/, '.css');
  await rename(join(staging, cssRel), join(staging, plainRel));
  cssFiles.push(plainRel);

  const jsPath = join(staging, `${cssRel}.js`);
  if (!existsSync(jsPath)) continue;
  const content = await readFile(jsPath, 'utf8');
  const importLine = `import "./${basename(plainRel)}";\n`;
  if (!content.includes(importLine)) {
    const updated = content.startsWith("'use client';\n") || content.startsWith('"use client";\n')
      ? content.replace(/^(['"]use client['"];\r?\n)/, `$1${importLine}`)
      : `${importLine}${content}`;
    await writeFile(jsPath, updated);
  }
}
cssFiles.sort();

// Re-attach non-module side-effect CSS imports (e.g. gallery/swiper.css) stripped during lib build.
const srcFiles = (await readdir(source, { recursive: true })).map((name) => name.replaceAll('\\', '/'));
for (const srcRel of srcFiles) {
  if (!/\.(ts|tsx)$/.test(srcRel)) continue;
  const srcText = await readFile(join(source, srcRel), 'utf8');
  const cssImports = [...srcText.matchAll(/^import\s+['"](\.\.?\/[^'"]+\.css)['"];/gm)].map((m) => m[1]);
  if (cssImports.length === 0) continue;
  const jsPath = join(staging, srcRel.replace(/\.(ts|tsx)$/, '.js'));
  if (!existsSync(jsPath)) continue;
  let content = await readFile(jsPath, 'utf8');
  const linesToAdd = cssImports
    .filter((spec) => existsSync(join(dirname(jsPath), spec)) && !content.includes(`"${spec}"`) && !content.includes(`'${spec}'`))
    .map((spec) => `import "${spec}";\n`)
    .join('');
  if (linesToAdd) {
    content = content.replace(/^\/\*\s*empty css\s*\*\/\r?\n/gm, '');
    content = /^['"]use client['"];\r?\n/.test(content)
      ? content.replace(/^(['"]use client['"];\r?\n)/, `$1${linesToAdd}`)
      : `${linesToAdd}${content}`;
    await writeFile(jsPath, content);
  }
}

// Also emit a combined styles.css for backwards compatibility with consumers importing `@mercuryui/ui/styles.css`.
const combinedCss = (
  await Promise.all(cssFiles.map((cssRel) => readFile(join(staging, cssRel), 'utf8')))
).join('\n');
await writeFile(join(staging, 'styles.css'), combinedCss);

const tsc = join(dirname(require.resolve('typescript/package.json')), 'bin', 'tsc');
const declarations = join(staging, 'types');
execFileSync(process.execPath, [
  tsc, '--project', join(ui, 'tsconfig.release.json'), '--outDir', declarations,
], { stdio: 'inherit' });

// The build extracts CSS, and NodeNext requires extensions in relative ESM declaration imports.
const declarationFiles = (await readdir(declarations, { recursive: true }))
  .filter((name) => name.endsWith('.d.ts'));
const declarationPaths = new Set(declarationFiles.map((name) => join(declarations, name)));
for (const path of declarationPaths) {
  const contents = await readFile(path, 'utf8');
  const updated = contents.replace(/^import\s+(['"])\.\.?\/[^'"\r\n]+\.css\1;\r?\n/gm, '')
    .replace(
      /(\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}(?:\/[^'"\r\n]+)?)\2/g,
      (match, prefix, quote, specifier) => {
        if (extname(specifier)) return match;
        const target = join(dirname(path), specifier);
        if (declarationPaths.has(`${target}.d.ts`)) return `${prefix}${quote}${specifier}.js${quote}`;
        if (declarationPaths.has(join(target, 'index.d.ts'))) return `${prefix}${quote}${specifier}/index.js${quote}`;
        return match;
      },
    );
  if (updated !== contents) await writeFile(path, updated);
}

const swiperRoot = dirname(require.resolve('swiper/package.json'));
const swiperLicense = await readFile(join(swiperRoot, 'LICENSE'), 'utf8');
await Promise.all([
  copyFile(join(source, 'tokens', 'tokens.css'), join(staging, 'tokens.css')),
  copyFile(join(ui, 'README.md'), join(staging, 'README.md')),
  copyFile(join(workspace, 'LICENSE'), join(staging, 'LICENSE')),
  copyFile(join(workspace, 'NOTICE'), join(staging, 'NOTICE')),
  writeFile(join(staging, 'THIRD-PARTY-NOTICES'), `Swiper styles are included in styles.css and gallery/swiper.css.\n\n${swiperLicense}`),
  writeFile(join(declarations, 'css.d.ts'), 'export {};\n'),
]);

if (existsSync(join(staging, 'package.json.js'))) {
  throw new Error('Private workspace package.json.js leaked into release output.');
}

const topLevelEntries = (await readdir(staging))
  .filter((name) => !['types', 'tokens.css', 'styles.css', 'package.json', 'README.md', 'LICENSE', 'NOTICE', 'THIRD-PARTY-NOTICES'].includes(name));

const manifest = {
  name: metadata.name,
  version: metadata.version,
  description: 'Liquid, tactile React components built on Base UI.',
  license: metadata.license,
  repository: metadata.repository,
  homepage: metadata.homepage,
  bugs: metadata.bugs,
  type: 'module',
  types: './types/index.d.ts',
  exports: {
    '.': {
      types: './types/index.d.ts',
      import: './index.js',
    },
    './experimental': {
      types: './types/experimental/index.d.ts',
      import: './experimental/index.js',
    },
    './tokens.css': { types: './types/css.d.ts', default: './tokens.css' },
    './styles.css': { types: './types/css.d.ts', default: './styles.css' },
  },
  files: [...topLevelEntries, 'types', 'tokens.css', 'styles.css', 'NOTICE', 'THIRD-PARTY-NOTICES'],
  sideEffects: metadata.sideEffects,
  peerDependencies: metadata.peerDependencies,
  dependencies: metadata.dependencies,
  publishConfig: { access: 'public', registry: 'https://registry.npmjs.org/' },
};

await writeFile(join(staging, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Release package: ${staging} (${cssFiles.length} split CSS modules + combined styles.css)`);

if (process.argv.includes('--pack')) {
  const npm = process.env.npm_execpath;
  if (!npm) throw new Error('Run pack:release through npm.');
  execFileSync(process.execPath, [
    npm, 'pack', staging, '--pack-destination', workspace, '--silent',
  ], { cwd: workspace, stdio: 'inherit' });
}
