import { fileURLToPath } from 'node:url';
const local = path => fileURLToPath(new URL(path, import.meta.url));
import react from '@vitejs/plugin-react';
import { getMercuryThemeInitScript } from './packages/ui/src/theme/initScript.tsx';

function mercuryPlaygroundThemeHeadPlugin() {
  return {
    name: 'mercury-playground-theme-head',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const file = String(ctx.filename ?? ctx.path ?? '').replace(/\\/g, '/');
        if (!file.endsWith('/tests/playground.html') && !file.endsWith('tests/playground.html')) return html;
        return {
          html,
          tags: [
            {
              tag: 'script',
              injectTo: 'head',
              children: getMercuryThemeInitScript({ defaultTheme: 'light' }),
            },
          ],
        };
      },
    },
  };
}

export default {
  plugins: [react(), mercuryPlaygroundThemeHeadPlugin()],
  cacheDir: './node_modules/.vite-tests',
  publicDir: 'apps/playground/public',
  resolve: { alias: [
    { find: '@mercuryui/ui/tokens.css', replacement: local('./packages/ui/src/tokens/tokens.css') },
    { find: '@mercuryui/ui', replacement: local('./packages/ui/src/index.ts') }
  ] },
  css: { modules: { localsConvention: 'camelCaseOnly' } }
};
