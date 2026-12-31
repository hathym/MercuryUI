import { fileURLToPath } from 'node:url';
const local = path => fileURLToPath(new URL(path, import.meta.url));
import react from '@vitejs/plugin-react';
export default {
  plugins: [react()],
  cacheDir: './node_modules/.vite-tests',
  publicDir: 'apps/playground/public',
  resolve: { alias: [
    { find: '@mercuryui/ui/tokens.css', replacement: local('./packages/ui/src/tokens/tokens.css') },
    { find: '@mercuryui/ui', replacement: local('./packages/ui/src/index.ts') }
  ] },
  css: { modules: { localsConvention: 'camelCaseOnly' } }
};

