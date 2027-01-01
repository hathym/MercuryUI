import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, extname, join } from 'node:path';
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

await build({
  configFile: false,
  root: ui,
  build: {
    outDir: staging,
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: {
        index: join(source, 'index.ts'),
        'experimental/index': join(source, 'experimental', 'index.ts'),
      },
      formats: ['es'],
      cssFileName: 'styles',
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
  writeFile(join(staging, 'THIRD-PARTY-NOTICES'), `Swiper styles are included in styles.css.\n\n${swiperLicense}`),
  writeFile(join(declarations, 'css.d.ts'), 'export {};\n'),
]);

const topLevelEntries = (await readdir(staging))
  .filter((name) => !['types', 'tokens.css', 'styles.css', 'package.json', 'README.md', 'LICENSE', 'NOTICE', 'THIRD-PARTY-NOTICES'].includes(name));

const manifest = {
  name: metadata.name,
  version: metadata.version,
  description: 'Liquid, tactile React components built on Base UI.',
  license: metadata.license,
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
console.log(`Release package: ${staging}`);

if (process.argv.includes('--pack')) {
  const npm = process.env.npm_execpath;
  if (!npm) throw new Error('Run pack:release through npm.');
  execFileSync(process.execPath, [
    npm, 'pack', staging, '--pack-destination', workspace, '--silent',
  ], { cwd: workspace, stdio: 'inherit' });
}
